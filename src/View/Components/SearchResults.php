<?php

declare(strict_types=1);

namespace Sunrice\Cms\View\Components;

use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Contracts\View\View;
use Illuminate\View\Component;
use Sunrice\Cms\Models\EntryTranslation;
use Sunrice\Cms\Site\Search as SiteSearch;
use Sunrice\Cms\Site\SearchResult;
use Sunrice\Cms\Support\Locales;

/**
 * A search's results, ready to show: how many, a filter by collection
 * (when the results come from more than one), each result with its
 * collection's name, title and an excerpt with the words searched marked,
 * and an image when it has one, page links, "Did you mean …" and, when
 * nothing matches, tips, Clear search and popular searches.
 *
 *     <x-sunrice-cms::search-results />                                  (searches ?q=… itself)
 *     <x-sunrice-cms::search-results :results="$results" :query="$query" /> (the search page's)
 *     <x-sunrice-cms::search-results collection="help" :per-page="20" :images="false" />
 *
 * Attributes: `results` and `query` (else it searches what ?q= holds, in
 * ?collection= when that's one of those searched), `collection` (handles,
 * or "help,faq": search these only), `per-page`, `filter` (false: no
 * filter by collection), `images` (false: none), `popular` (a list of
 * searches to offer instead of `sunrice-cms.search.popular`), `excerpt`
 * (its length in characters, 160; 0: none), `styles` (false: no default
 * styles). With a slot, the markup is yours: `$component->items`
 * (SearchResult), `->results`, `->filters`, `->suggestion` … Other
 * attributes go on the wrapper. Classes start `sunrice-search-results`.
 *
 * @api
 */
final class SearchResults extends Component
{
    public string $query;

    public string $locale;

    /** @var LengthAwarePaginator<int, EntryTranslation> */
    public LengthAwarePaginator $results;

    /** @var list<SearchResult> */
    public array $items;

    /** The collection shown (?collection=), or null for all. */
    public ?string $current;

    /** @var list<array{handle: string|null, title: string, count: int, url: string, current: bool}> the filter's links, "All" first; empty when there's nothing to filter */
    public array $filters = [];

    public ?string $suggestion = null;

    public ?string $suggestionUrl = null;

    /** @var list<array{query: string, url: string}> */
    public array $popular = [];

    /** The search page without a search. */
    public string $clearUrl;

    /**
     * @param  LengthAwarePaginator<int, EntryTranslation>|null  $results
     * @param  string|list<string>|null  $collection
     * @param  list<string>|null  $popular
     */
    public function __construct(
        ?LengthAwarePaginator $results = null,
        ?string $query = null,
        string|array|null $collection = null,
        ?int $perPage = null,
        public bool $filter = true,
        public bool $images = true,
        ?array $popular = null,
        public int $excerpt = 160,
        public bool $styles = true,
        public string $pageName = 'page',
    ) {
        $search = app(SiteSearch::class);
        $this->locale = Locales::current();
        $this->query = $query !== null ? trim(mb_substr($query, 0, SiteSearch::MAX)) : SiteSearch::queryFrom();
        $limit = is_string($collection) ? array_values(array_filter(array_map(trim(...), explode(',', $collection)))) : $collection;
        $asked = request()->query(SiteSearch::FILTER);
        $this->current = is_string($asked) && $asked !== '' && in_array($asked, $search->handles($limit), true) ? $asked : null;
        $this->results = $results ?? $search->entries($this->query, $this->current === null ? $limit : [$this->current], $perPage, $this->locale, $pageName);
        $this->items = SearchResult::many($this->results->items(), $this->query, $this->locale, max(40, $excerpt));
        $this->clearUrl = SiteSearch::url($this->locale);
        if ($this->query !== '') {
            if ($filter) {
                $this->filters = $this->filters($search->collections($this->query, $limit, $this->locale));
            }
            if ($this->results->total() === 0) {
                $this->suggestion = $search->suggest($this->query, $limit, $this->locale);
                $this->suggestionUrl = $this->suggestion === null ? null : $this->clearUrl.'?'.http_build_query([SiteSearch::NAME => $this->suggestion]);
            }
        }
        $this->popular = array_map(fn (string $search): array => ['query' => $search, 'url' => $this->clearUrl.'?'.http_build_query([SiteSearch::NAME => $search])],
            $popular !== null ? array_values(array_filter($popular, is_string(...))) : SiteSearch::popular($this->locale));
    }

    public function render(): View
    {
        return view('sunrice-cms::components.search-results');
    }

    /**
     * Links to each collection's results, "All" first: only when the
     * results come from more than one (or one is shown).
     *
     * @param  list<array{handle: string, title: string, count: int}>  $counts
     * @return list<array{handle: string|null, title: string, count: int, url: string, current: bool}>
     */
    private function filters(array $counts): array
    {
        if (count($counts) < 2 && $this->current === null) {
            return [];
        }
        $request = request();
        $base = $request->query();
        unset($base[$this->pageName], $base[SiteSearch::FILTER]);
        $url = fn (?string $handle): string => $request->url().'?'.http_build_query($handle === null ? $base : [...$base, SiteSearch::FILTER => $handle]);
        $links = [['handle' => null, 'title' => (string) __('sunrice-cms::site.search.all'), 'count' => array_sum(array_column($counts, 'count')), 'url' => $url(null), 'current' => $this->current === null]];
        foreach ($counts as $count) {
            $links[] = [...$count, 'url' => $url($count['handle']), 'current' => $this->current === $count['handle']];
        }

        return $links;
    }
}
