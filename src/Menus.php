<?php

declare(strict_types=1);

namespace Sunrice\Cms;

use Sunrice\Cms\Models\Entry;
use Sunrice\Cms\Models\Menu;
use Sunrice\Cms\Models\MenuItem;
use Sunrice\Cms\Site\EntryVisibility;
use Sunrice\Cms\Site\Page;
use Sunrice\Cms\Site\Site;
use Sunrice\Cms\Support\Locales;
use Sunrice\Cms\Support\SiteCache;

/**
 * Menus for templates: items with their label and URL in a language, and
 * whether they're the page shown (`active`) or lead to it (`active_trail`:
 * the page is below them in the menu, or on the site: an entry's listing
 * page and its parent entries). A link with a query string is the page
 * shown only when the address has the same values, and then wins over the
 * link without it (which is on the trail). Links to entries, terms and
 * listing pages that aren't on the site are left out, with what's under
 * them; so are links to taxonomy index pages that are off. Loaded once per
 * request.
 *
 * @phpstan-type MenuLink array{label: string, url: string, new_tab: bool, active: bool, active_trail: bool, children: list<mixed>}
 *
 * @api
 */
final class Menus
{
    /** @var array<string, list<array{label: string, url: string, new_tab: bool, children: list<mixed>}>> */
    private array $resolved = [];

    /** @var array<int, int> the menus' linked entries the visitor may see (id => position), while they're built */
    private array $visibleEntries = [];

    /**
     * A menu's items: [['label' => …, 'url' => …, 'new_tab' => …, 'active' => …,
     * 'active_trail' => …, 'children' => […]], …]; empty for an unknown menu.
     *
     * @return list<MenuLink>
     */
    public function get(string $handle, ?string $locale = null): array
    {
        $locale ??= Locales::current();
        $key = "{$handle}:{$locale}";
        if (! array_key_exists($key, $this->resolved)) {
            // All the menus in a language under one key (a page shows several). Their links are full URLs: per host.
            /** @var array<string, list<array{label: string, url: string, new_tab: bool, children: list<mixed>}>> $menus */
            // Per kind of visitor when plugins hide entries from some (Cms::hideEntriesUsing()).
            $menus = app(SiteCache::class)->remember('menus:'.sha1(url('/').'|'.$locale.'|'.app(EntryVisibility::class)->key()), function () use ($locale): array {
                $menus = [];
                $all = Menu::query()->with('items.entry.translations', 'items.entry.collection', 'items.term.translations', 'items.term.taxonomy', 'items.collection', 'items.taxonomy')->get();
                // Links to entries hidden from this visitor are left out, with what's under them.
                $linked = $all->flatMap(fn (Menu $menu) => $menu->items->pluck('entry_id'))->filter(fn (mixed $id): bool => is_int($id))->unique()->values()->all();
                $this->visibleEntries = array_flip(app(EntryVisibility::class)->visibleEntryIds(array_values($linked)));
                foreach ($all as $menu) {
                    $menus[$menu->handle] = $this->tree($menu->items->all(), null, $locale);
                }

                return $menus;
            }, SiteCache::MENUS);
            $this->resolved[$key] = $menus[$handle] ?? [];
        }

        // Which link is the page shown: per request, so not cached with them.
        $current = ['path' => self::normalize(request()->url()), 'query' => request()->query(), 'above' => $this->above()];
        $best = self::bestScore($this->resolved[$key], $current);

        return self::mark($this->resolved[$key], $current, $best);
    }

    /**
     * @param  list<array{label: string, url: string, new_tab: bool, children: list<mixed>}>  $items
     * @param  array{path: string, query: array<mixed>, above: list<string>}  $current
     * @return list<MenuLink>
     */
    private static function mark(array $items, array $current, int $best): array
    {
        $marked = [];
        foreach ($items as $item) {
            /** @var list<array{label: string, url: string, new_tab: bool, children: list<mixed>}> $children */
            $children = $item['children'];
            $children = self::mark($children, $current, $best);
            $score = self::score($item['url'], $current);
            $active = $score >= 0 && $score === $best;
            $trail = $score >= 0
                || in_array(self::normalize($item['url']), $current['above'], true) && parse_url($item['url'], PHP_URL_QUERY) === null
                || array_filter($children, fn (array $child): bool => $child['active_trail']) !== [];
            $marked[] = ['label' => $item['label'], 'url' => $item['url'], 'new_tab' => $item['new_tab'], 'active' => $active, 'active_trail' => $trail, 'children' => $children];
        }

        return $marked;
    }

    /**
     * The best score of any link in the menu (-1: none is the page shown).
     *
     * @param  list<array{label: string, url: string, new_tab: bool, children: list<mixed>}>  $items
     * @param  array{path: string, query: array<mixed>, above: list<string>}  $current
     */
    private static function bestScore(array $items, array $current): int
    {
        $best = -1;
        foreach ($items as $item) {
            /** @var list<array{label: string, url: string, new_tab: bool, children: list<mixed>}> $children */
            $children = $item['children'];
            $best = max($best, self::score($item['url'], $current), self::bestScore($children, $current));
        }

        return $best;
    }

    /**
     * How well a link matches the page shown: -1 not at all, else how many
     * of its query string's values the address has (it must have them all).
     *
     * @param  array{path: string, query: array<mixed>, above: list<string>}  $current
     */
    private static function score(string $url, array $current): int
    {
        if (self::normalize($url) !== $current['path']) {
            return -1;
        }
        parse_str((string) parse_url($url, PHP_URL_QUERY), $query);
        foreach ($query as $name => $value) {
            $given = $current['query'][$name] ?? null;
            if (is_array($value) ? ! is_array($given) || array_diff(array_map(strval(...), array_filter($value, is_scalar(...))), array_map(strval(...), array_filter($given, is_scalar(...)))) !== [] : ! is_scalar($given) || (string) $given !== $value) {
                return -1;
            }
        }

        return count($query);
    }

    /**
     * The pages above the entry shown, as compared URLs: its collection's
     * listing page and its parent entries.
     *
     * @return list<string>
     */
    private function above(): array
    {
        $page = Page::current();
        $translation = $page?->type === Page::ENTRY ? $page->entry : null;
        $entry = $translation?->entry;
        if ($page === null || $entry === null) {
            return [];
        }
        $listing = $entry->collection->listingUrl($page->locale);
        $urls = $listing === null ? [] : [self::normalize($listing)];
        $ancestors = $entry->newCollection($entry->ancestors())->loadMissing(['translations', 'collection']);
        foreach ($ancestors as $ancestor) {
            $live = $ancestor->translation($page->locale);
            $live = $live !== null && $live->isLive() ? $live : $ancestor->mainTranslation();
            $live?->setRelation('entry', $ancestor);
            $url = $live !== null && $live->isLive() ? app(Site::class)->urlIn($live, $page->locale) : null;
            if ($url !== null) {
                $urls[] = self::normalize($url);
            }
        }

        return $urls;
    }

    /** A URL to compare: full, without a trailing slash, query or anchor. */
    private static function normalize(string $url): string
    {
        $url = (string) preg_replace('/[?#].*$/', '', $url);

        return rtrim(str_starts_with($url, '/') ? url($url) : $url, '/');
    }

    public function flush(): void
    {
        $this->resolved = [];
    }

    /**
     * @param  array<int, MenuItem>  $items
     * @return list<array{label: string, url: string, new_tab: bool, children: list<mixed>}>
     */
    private function tree(array $items, ?int $parent, string $locale): array
    {
        $tree = [];
        foreach ($items as $item) {
            if ($item->parent_id !== $parent) {
                continue;
            }
            $link = $this->link($item, $locale);
            if ($link === null) {
                continue;
            }
            $tree[] = [...$link, 'new_tab' => $item->new_tab, 'children' => $this->tree($items, $item->id, $locale)];
        }

        return $tree;
    }

    /** @return array{label: string, url: string}|null */
    private function link(MenuItem $item, string $locale): ?array
    {
        // A label in this language wins; without one, the target's title in this language, when it has
        // one, comes before the main language's label (a custom English "Team" isn't shown on /id when
        // the target reads "Tim" there), except for a listing link with filters.
        $own = self::text($item->labels[$locale] ?? null);
        $main = self::text($item->labels[Locales::default()] ?? null);
        if ($item->term_id !== null) {
            // A term's page, in this language or else the main one.
            $term = $item->term;
            // In a collection that's gone (or in the trash): left out, not another collection's page.
            if ($term === null || $term->trashed() || ($item->collection_id !== null && ($item->collection === null || $item->collection->trashed()))) {
                return null;
            }
            $translation = $term->translation($locale);
            // With a collection: its term page there (/books/tags/featured); without, the same page wherever the menu shows.
            $translation?->setRelation('term', $term)->in($item->collection_id !== null ? $item->collection : null);
            $url = $translation === null ? null : app(Site::class)->termUrlIn($translation, $locale, followPage: false);

            return $url === null ? null : ['label' => $own ?? ($translation->locale === $locale ? $translation->title : ($main ?? $translation->title)), 'url' => $url];
        }
        if ($item->taxonomy_id !== null) {
            // A taxonomy's index page: the shared one, or with a collection that collection's (/books/tags).
            $taxonomy = $item->taxonomy;
            $in = $item->collection_id !== null ? $item->collection : null;
            if ($taxonomy === null || $taxonomy->trashed() || ($item->collection_id !== null && ($in === null || $in->trashed()))
                || ($url = $taxonomy->indexUrl($locale, $in)) === null) {
                return null;
            }
            $translated = $taxonomy->getAttribute('translations');
            $hasTitle = is_array($translated) && is_array($translated[$locale] ?? null) && self::text($translated[$locale]['title'] ?? null) !== null;

            return ['label' => $own ?? ($hasTitle ? $taxonomy->titleIn($locale) : ($main ?? $taxonomy->titleIn($locale))), 'url' => $url];
        }
        if ($item->collection_id !== null) {
            $collection = $item->collection;
            if ($collection === null || $collection->trashed() || ($url = $collection->listingUrl($locale)) === null) {
                return null;
            }
            // Its filters, in every language (a term filter takes a slug in any language).
            $url .= $item->query_string !== null ? '?'.$item->query_string : '';

            $translated = $collection->getAttribute('translations');
            // A link with filters ("For sale") means more than the listing's title: its main-language label comes first.
            $hasTitle = $item->query_string === null && is_array($translated) && is_array($translated[$locale] ?? null) && self::text($translated[$locale]['title'] ?? null) !== null;

            return ['label' => $own ?? ($hasTitle ? $collection->titleIn($locale) : ($main ?? $collection->titleIn($locale))), 'url' => $url];
        }
        if ($item->entry_id === null) {
            return $item->url === null ? null : ['label' => $own ?? $main ?? $item->url, 'url' => $item->url];
        }
        $entry = $item->entry;
        if (! $entry instanceof Entry || $entry->trashed() || $entry->collection->trashed() || ! isset($this->visibleEntries[$entry->id])) {
            return null;
        }
        $translation = $entry->translation($locale);
        $translation = $translation !== null && $translation->isLive() ? $translation : $entry->mainTranslation();
        // Its entry (and the entry's collection) are loaded already: the URL needs no queries of its own.
        $translation?->setRelation('entry', $entry);
        // Not live in this language: the main language's page (at this language's address with Site::fallback()).
        $url = $translation !== null && $translation->isLive() ? app(Site::class)->urlIn($translation, $locale) : null;

        return $url === null ? null : ['label' => $own ?? ($translation->locale === $locale ? (string) $translation->title : ($main ?? (string) $translation->title)), 'url' => $url];
    }

    private static function text(mixed $text): ?string
    {
        return is_string($text) && trim($text) !== '' ? $text : null;
    }
}
