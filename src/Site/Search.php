<?php

declare(strict_types=1);

namespace Sunrice\Cms\Site;

use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Collection as EloquentCollection;
use Illuminate\Http\Request;
use Illuminate\Pagination\LengthAwarePaginator as Paginated;
use Illuminate\Pagination\Paginator;
use Sunrice\Cms\Fields\HydrationContext;
use Sunrice\Cms\Models\Collection;
use Sunrice\Cms\Models\EntryTranslation;
use Sunrice\Cms\Support\Locales;
use Sunrice\Cms\Support\SiteCache;

/**
 * Site search: live entries with pages of their own, in one language
 * (and, with the main-language fallback, the main language's of entries
 * not live in it, linking to their page at that language's address),
 * holding every word searched, in any order, in their title or field text.
 * Each word also matches as its plain form and its synonyms (SearchWords,
 * `sunrice-cms.search.synonyms`). Entries whose title holds what was
 * typed come first, then those whose title holds more of the words, then
 * newest first. Used by the search page (/search?q=…), the live results
 * of <x-sunrice-cms::search-box> (/search/suggestions) and the
 * <x-sunrice-cms::search> and <x-sunrice-cms::search-results> components.
 *
 * Each database matches a word its own way, with the index the
 * collections migration (000002) makes: MySQL and MariaDB with the
 * FULLTEXT index in boolean mode (words starting with it), Postgres with
 * the GIN index on the words (the 'simple' dictionary, prefix matches),
 * and SQLite (development), or a word those indexes can't take (shorter
 * than three characters, holding punctuation, a MySQL stopword), with a
 * LIKE scan matching it literally anywhere (% and _ aren't wildcards).
 * The same search within a minute is answered from the site cache (ids
 * and counts only, never models).
 *
 *     app(Search::class)->entries('coffee', ['blog'], perPage: 20)
 *     app(Search::class)->collections('coffee')  // [['handle' => 'blog', 'title' => 'Blog', 'count' => 3], …]
 *     app(Search::class)->suggest('cofee')       // 'coffee' (Did you mean), or null
 *
 * Config `sunrice-cms.search`: `enabled`, `path`, `collections` (handles;
 * null: every collection with pages), `per_page`, `per_minute`,
 * `per_minute_global`, `synonyms`, `popular` and `suggestions`.
 *
 * @api
 */
final class Search
{
    /** The query string's name: ?q=… */
    public const NAME = 'q';

    /** The query string's name of the collection the search page shows: ?collection=blog. */
    public const FILTER = 'collection';

    /** Longer searches are cut. */
    public const MAX = 100;

    /** Seconds a search's results are kept (under the content version too). */
    private const CACHE_TTL = 60;

    /** Seconds the "Did you mean" words are kept (under the content version too). */
    private const WORDS_TTL = 600;

    /** InnoDB's default stopwords of three letters or more: never in its FULLTEXT index, matched with LIKE. */
    private const MYSQL_STOPWORDS = ['about', 'are', 'com', 'for', 'from', 'how', 'that', 'the', 'this', 'was', 'what', 'when', 'where', 'who', 'will', 'with', 'und', 'www'];

    public function __construct(private readonly SiteCache $cache, private readonly SearchWords $words) {}

    public static function enabled(): bool
    {
        return filter_var(config('sunrice-cms.search.enabled', true), FILTER_VALIDATE_BOOL);
    }

    /** The search page in a language: /search, /id/search. */
    public static function url(?string $locale = null): string
    {
        $locale ??= Locales::current();

        return url(Locales::prefix($locale).'/'.self::path());
    }

    /** The live results' address (JSON, or HTML with ?format=html): /search/suggestions. */
    public static function suggestionsUrl(): string
    {
        return url(self::path().'/suggestions');
    }

    /** @internal */
    public static function path(): string
    {
        $path = config('sunrice-cms.search.path', 'search');

        return is_string($path) && trim($path, '/') !== '' ? trim($path, '/') : 'search';
    }

    /** What was searched (?q=… or another name), trimmed and cut to MAX characters. */
    public static function queryFrom(?Request $request = null, string $name = self::NAME): string
    {
        $query = ($request ?? request())->query($name);

        return is_string($query) ? trim(mb_substr($query, 0, self::MAX)) : '';
    }

    /**
     * The handles of the collections searched: those given, else those in
     * config, else every one with pages; only collections with pages.
     *
     * @param  list<string>|null  $collections
     * @return list<string>
     */
    public function handles(?array $collections = null): array
    {
        $collections ??= self::configured();

        return array_values(array_filter(Collection::query()->whereNotNull('route')->when($collections !== null, fn (Builder $q) => $q->whereIn('handle', $collections ?? []))
            ->orderBy('id')->pluck('handle')->all(), is_string(...)));
    }

    /**
     * @param  list<string>|null  $collections  handles; null: those in config, else every one with pages
     * @return LengthAwarePaginator<int, EntryTranslation>
     */
    public function entries(string $query, ?array $collections = null, ?int $perPage = null, ?string $locale = null, string $pageName = 'page'): LengthAwarePaginator
    {
        $query = trim(mb_substr($query, 0, self::MAX));
        $collections ??= self::configured();
        $perPage ??= is_numeric($configured = config('sunrice-cms.search.per_page', 10)) ? (int) $configured : 10;
        $perPage = max(1, min(100, $perPage));
        $locale ??= Locales::current();
        $page = Paginator::resolveCurrentPage($pageName);

        $found = $query === '' ? ['ids' => [], 'total' => 0] : $this->cache->remember(
            // Per kind of visitor when plugins hide entries from some (Cms::hideEntriesUsing()).
            'search:'.$this->key([$locale, $query, $collections, $perPage, $page]),
            fn (): array => $this->find($query, $collections, $perPage, $locale, $page),
            ttl: self::CACHE_TTL,
        );
        $items = $found['ids'] === [] ? new EloquentCollection : EntryTranslation::query()->whereKey($found['ids'])->with(SiteController::listed($locale))->get()
            ->sortBy(fn (EntryTranslation $translation): int => (int) array_search($translation->id, $found['ids'], true))->values();
        // Hydrated together: the first values() loads what all of them point at.
        (new HydrationContext($locale))->share($items);

        return (new Paginated($items, $found['total'], $perPage, $page, ['path' => Paginator::resolveCurrentPath(), 'pageName' => $pageName]))->withQueryString();
    }

    /**
     * How many entries each collection has among a search's results, most
     * first: the search page's filter.
     *
     * @param  list<string>|null  $collections
     * @return list<array{handle: string, title: string, count: int}>
     */
    public function collections(string $query, ?array $collections = null, ?string $locale = null): array
    {
        $query = trim(mb_substr($query, 0, self::MAX));
        $collections ??= self::configured();
        $locale ??= Locales::current();
        if ($query === '') {
            return [];
        }
        /** @var array<int, int> $counts */
        $counts = $this->cache->remember('search-counts:'.$this->key([$locale, $query, $collections]), function () use ($query, $collections, $locale): array {
            $builder = $this->base($collections, $locale);
            $this->matching($builder, $query);
            $counts = [];
            foreach ($builder->toBase()->select('collection_id')->selectRaw('count(*) as aggregate')->groupBy('collection_id')->get() as $row) {
                if (is_numeric($row->collection_id ?? null) && is_numeric($row->aggregate ?? null)) {
                    $counts[(int) $row->collection_id] = (int) $row->aggregate;
                }
            }

            return $counts;
        }, ttl: self::CACHE_TTL);
        if ($counts === []) {
            return [];
        }
        $found = [];
        foreach (Collection::query()->whereKey(array_keys($counts))->get() as $collection) {
            $found[] = ['handle' => $collection->handle, 'title' => $collection->titleIn($locale), 'count' => $counts[$collection->id] ?? 0];
        }
        usort($found, fn (array $a, array $b): int => [$b['count'], $a['title']] <=> [$a['count'], $b['title']]);

        return $found;
    }

    /**
     * How many entries a search finds (cached as collections() is).
     *
     * @param  list<string>|null  $collections
     */
    public function count(string $query, ?array $collections = null, ?string $locale = null): int
    {
        return array_sum(array_column($this->collections($query, $collections, $locale), 'count'));
    }

    /**
     * "Did you mean …?": the search with each word that matches nothing
     * replaced by the closest word of the site's own (the titles and text
     * of what it searches, and the synonyms), when that finds something;
     * null otherwise.
     *
     * @param  list<string>|null  $collections
     */
    public function suggest(string $query, ?array $collections = null, ?string $locale = null): ?string
    {
        $collections ??= self::configured();
        $locale ??= Locales::current();
        $words = $this->words->words(trim(mb_substr($query, 0, self::MAX)));
        if ($words === []) {
            return null;
        }
        $vocabulary = $this->vocabulary($collections, $locale);
        if ($vocabulary === []) {
            return null;
        }
        $changed = false;
        $suggested = [];
        foreach ($words as $word) {
            if (mb_strlen($word) < 3 || preg_match('/\d/', $word) === 1 || $this->known($word, $vocabulary)) {
                $suggested[] = $word;

                continue;
            }
            $closest = self::closest($word, $vocabulary);
            $suggested[] = $closest ?? $word;
            $changed = $changed || $closest !== null;
        }
        if (! $changed) {
            return null;
        }
        $suggestion = implode(' ', $suggested);

        return $this->count($suggestion, $collections, $locale) > 0 ? $suggestion : null;
    }

    /**
     * Searches to offer (`sunrice-cms.search.popular`: a list for every
     * language, or lists by language code, '*' for the others), at most ten.
     *
     * @return list<string>
     */
    public static function popular(?string $locale = null): array
    {
        $locale ??= Locales::current();
        $configured = config('sunrice-cms.search.popular', []);
        if (! is_array($configured)) {
            return [];
        }
        $list = array_is_list($configured) ? $configured : ($configured[$locale] ?? $configured['*'] ?? []);
        $searches = array_values(array_unique(array_filter(array_map(
            fn (mixed $search): string => is_string($search) ? trim(mb_substr($search, 0, self::MAX)) : '',
            is_array($list) ? $list : [],
        ), fn (string $search): bool => $search !== '')));

        return array_slice($searches, 0, 10);
    }

    /**
     * The site's words for "Did you mean": lower case, three letters or
     * more, no digits, from the titles and the start of the text of the
     * live entries searched (the newest 2,000) and the synonyms. Kept for
     * ten minutes, per language and kind of visitor.
     *
     * @param  list<string>|null  $collections
     * @return list<string>
     */
    public function vocabulary(?array $collections = null, ?string $locale = null): array
    {
        $collections ??= self::configured();
        $locale ??= Locales::current();

        return $this->cache->remember('search-words:'.$this->key([$locale, $collections]), function () use ($collections, $locale): array {
            $rows = $this->base($collections, $locale)->orderByDesc('published_at')->limit(2000)->toBase()
                ->select('title')->selectRaw('substr(search_text, 1, 3000) as text')->get();
            $titles = [];
            $counts = [];
            foreach ($rows as $row) {
                foreach (self::split(is_string($row->title ?? null) ? $row->title : '') as $word) {
                    $titles[$word] = true;
                }
                foreach (self::split(is_string($row->text ?? null) ? $row->text : '') as $word) {
                    $counts[$word] = ($counts[$word] ?? 0) + 1;
                }
            }
            arsort($counts);
            $words = $titles + array_fill_keys(array_slice(array_keys($counts), 0, 5000), true);
            foreach ($this->words->synonyms() as $group) {
                foreach ($group as $word) {
                    $words[$word] = true;
                }
            }

            return array_map(strval(...), array_keys($words));
        }, ttl: self::WORDS_TTL);
    }

    /**
     * The ids on one page of results, in order, and how many there are in all.
     *
     * @param  list<string>|null  $collections
     * @return array{ids: list<int>, total: int}
     */
    private function find(string $query, ?array $collections, int $perPage, string $locale, int $page): array
    {
        $builder = $this->base($collections, $locale);
        $this->matching($builder, $query);
        $total = $builder->toBase()->getCountForPagination();
        if ($total === 0) {
            return ['ids' => [], 'total' => 0];
        }
        $this->order($builder, $query);
        $ids = $builder->orderByDesc('published_at')->orderByDesc('id')->forPage($page, $perPage)->pluck('id')->all();

        return ['ids' => array_values(array_filter($ids, is_int(...))), 'total' => $total];
    }

    /**
     * What the site may list to this visitor: live, in the language (entries
     * not live in it in the main one, with the fallback, as their pages are
     * shown), of the collections searched, not what plugins hide from this
     * visitor (Cms::hideEntriesUsing()).
     *
     * @param  list<string>|null  $collections
     * @return Builder<EntryTranslation>
     */
    private function base(?array $collections, string $locale): Builder
    {
        $query = app(EntryVisibility::class)->apply(EntryTranslation::query()->live()->shownIn($locale));
        if (app()->bound(ContentAudience::class)) {
            app(ContentAudience::class)->search($query);
        }

        return $query
            ->whereIn('collection_id', Collection::query()->whereNotNull('route')
                ->when($collections !== null, fn (Builder $q) => $q->whereIn('handle', $collections ?? []))->select('id'));
    }

    /**
     * Only what holds every word searched (any of its forms), the
     * database's own way.
     *
     * @param  Builder<EntryTranslation>  $builder
     */
    private function matching(Builder $builder, string $query): void
    {
        $driver = $builder->getModel()->getConnection()->getDriverName();
        $groups = $this->words->groups($query);
        if ($groups === []) {
            $builder->whereRaw('1 = 0');

            return;
        }
        foreach ($groups as $forms) {
            $builder->where(function (Builder $any) use ($forms, $driver): void {
                if (in_array($driver, ['mysql', 'mariadb'], true) && self::indexable($forms, $driver)) {
                    $any->whereFullText(['title', 'search_text'], implode(' ', array_map(fn (string $form): string => $form.'*', $forms)), ['mode' => 'boolean']);
                } elseif ($driver === 'pgsql' && self::indexable($forms, $driver)) {
                    // The expression of the index in migration 000002, exactly.
                    $any->whereRaw("to_tsvector('simple', coalesce(title, '') || ' ' || coalesce(search_text, '')) @@ to_tsquery('simple', ?)", [implode(' | ', array_map(fn (string $form): string => $form.':*', $forms))]);
                } else {
                    $operator = $driver === 'pgsql' ? 'ILIKE' : 'LIKE';
                    foreach ($forms as $form) {
                        $like = self::like($form);
                        $any->orWhereRaw("title {$operator} ? ESCAPE '!'", [$like])->orWhereRaw("search_text {$operator} ? ESCAPE '!'", [$like]);
                    }
                }
            });
        }
    }

    /**
     * Entries whose title holds what was typed first, then those whose
     * title holds more of the words (in any form). Cheap: run on what
     * matched only.
     *
     * @param  Builder<EntryTranslation>  $builder
     */
    private function order(Builder $builder, string $query): void
    {
        $operator = $builder->getModel()->getConnection()->getDriverName() === 'pgsql' ? 'ILIKE' : 'LIKE';
        $builder->orderByRaw("CASE WHEN title {$operator} ? ESCAPE '!' THEN 0 ELSE 1 END", [self::like($query)]);
        $groups = $this->words->groups($query);
        if (count($groups) > 1) {
            $sum = [];
            $bindings = [];
            foreach ($groups as $forms) {
                $sum[] = 'CASE WHEN '.implode(' OR ', array_fill(0, count($forms), "title {$operator} ? ESCAPE '!'")).' THEN 1 ELSE 0 END';
                array_push($bindings, ...array_map(self::like(...), $forms));
            }
            $builder->orderByRaw('('.implode(' + ', $sum).') DESC', $bindings);
        }
    }

    /**
     * Whether the database's index finds every one of these forms: letters
     * and digits only, and for MySQL three characters or more, not a stopword.
     *
     * @param  list<string>  $forms
     */
    private static function indexable(array $forms, string $driver): bool
    {
        foreach ($forms as $form) {
            if (preg_match('/^[\p{L}\p{N}]+$/u', $form) !== 1) {
                return false;
            }
            if ($driver !== 'pgsql' && (mb_strlen($form) < 3 || in_array($form, self::MYSQL_STOPWORDS, true))) {
                return false;
            }
        }

        return true;
    }

    /** `%text%`, the text taken literally: ! escapes %, _ and itself. */
    private static function like(string $text): string
    {
        return '%'.str_replace(['!', '%', '_'], ['!!', '!%', '!_'], $text).'%';
    }

    /** @param  list<string>  $vocabulary */
    private function known(string $word, array $vocabulary): bool
    {
        $forms = $this->words->groups($word)[0] ?? [$word];
        foreach ($vocabulary as $known) {
            foreach ($forms as $form) {
                if (str_starts_with($known, $form)) {
                    return true;
                }
            }
        }

        return false;
    }

    /**
     * The closest word: at most one change for words of four letters, two
     * up to seven, three past that; the first alphabetically on a tie.
     *
     * @param  list<string>  $vocabulary
     */
    private static function closest(string $word, array $vocabulary): ?string
    {
        $length = mb_strlen($word);
        $allowed = $length <= 4 ? 1 : ($length <= 7 ? 2 : 3);
        $best = null;
        $bestDistance = PHP_INT_MAX;
        foreach ($vocabulary as $known) {
            if (abs(mb_strlen($known) - $length) > $allowed) {
                continue;
            }
            $distance = levenshtein($word, $known);
            if ($distance <= $allowed && ($distance < $bestDistance || ($distance === $bestDistance && strcmp($known, (string) $best) < 0))) {
                [$best, $bestDistance] = [$known, $distance];
            }
        }

        return $best;
    }

    /** @return list<string> */
    private static function split(string $text): array
    {
        return array_values(array_filter(
            preg_split('/[^\p{L}\p{N}]+/u', mb_strtolower($text)) ?: [],
            fn (string $word): bool => mb_strlen($word) >= 3 && mb_strlen($word) <= 30 && preg_match('/\d/', $word) !== 1,
        ));
    }

    /** @return list<string>|null */
    private static function configured(): ?array
    {
        $configured = config('sunrice-cms.search.collections');

        return is_array($configured) ? array_values(array_filter($configured, is_string(...))) : null;
    }

    /** @param  array<mixed>  $parts */
    private function key(array $parts): string
    {
        return sha1(serialize([...$parts, Site::fallback(), config('sunrice-cms.search.synonyms'), app(EntryVisibility::class)->key()]));
    }
}
