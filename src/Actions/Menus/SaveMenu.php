<?php

declare(strict_types=1);

namespace Sunrice\Cms\Actions\Menus;

use Illuminate\Contracts\Auth\Access\Authorizable;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;
use Illuminate\Validation\Validator as ValidatorInstance;
use Sunrice\Admin\Activity\ActivityLog;
use Sunrice\Cms\Events\MenuSaved;
use Sunrice\Cms\Menus;
use Sunrice\Cms\Models\Collection;
use Sunrice\Cms\Models\Entry;
use Sunrice\Cms\Models\Menu;
use Sunrice\Cms\Models\MenuItem;
use Sunrice\Cms\Models\Taxonomy;
use Sunrice\Cms\Models\Term;
use Sunrice\Cms\Support\Access;
use Sunrice\Cms\Support\Locales;
use Sunrice\Cms\Support\SafeUrl;
use Sunrice\Cms\Support\Versioned;

/**
 * Replaces a menu's items with the given tree. Each item: entry_id (an
 * entry), term_id (a term's page; with collection_id, its page there),
 * collection_id (its listing page), taxonomy_id (its shared index page;
 * with collection_id, its index page there) or url (a safe address), labels by language (required for an
 * address), new_tab, and children (three levels at most). A listing
 * page's link may take `query`, its filters as a query string
 * ("listing_type=for-sale"), added to its address in every language.
 * Given the menu's `version` the editor opened, a save over someone
 * else's newer one (or a reorder since) is refused.
 *
 * @api
 */
final class SaveMenu
{
    public const MAX_DEPTH = 3;

    public const MAX_ITEMS = 200;

    public function __construct(
        private readonly ActivityLog $activity,
        private readonly Menus $menus,
    ) {}

    /**
     * @param  array<mixed>  $items
     * @param  int|string|null  $version  the one the editor opened: a save over someone else's newer one is refused (null: no check)
     *
     * @throws ValidationException
     */
    public function handle(Menu $menu, array $items, int|string|null $version = null, ?Authorizable $user = null): void
    {
        $expected = Versioned::expected($version);
        $rules = ['items' => ['array', 'list']];
        $count = 0;
        $menu->loadMissing('items');
        $existingEntries = array_values(array_unique(array_filter($menu->items->pluck('entry_id')->all(), is_int(...))));
        $existingTerms = array_values(array_unique(array_filter($menu->items->pluck('term_id')->all(), is_int(...))));
        $existingTaxonomies = array_values(array_unique(array_filter($menu->items->pluck('taxonomy_id')->all(), is_int(...))));
        $existingCollections = array_values(array_unique(array_filter($menu->items->pluck('collection_id')->all(), is_int(...))));
        /** @var array<int, Entry> $entriesById */
        $entriesById = [];
        /** @var array<int, Term> $termsById */
        $termsById = [];
        $entryIds = [];
        $termIds = [];
        self::collectTargetIds($items, 1, $entryIds, $termIds);
        foreach ($entryIds === [] ? [] : Entry::withTrashed()->with(['collection', 'translations'])->whereKey(array_values($entryIds))->get() as $entry) {
            $entriesById[$entry->id] = $entry;
        }
        foreach ($termIds === [] ? [] : Term::withTrashed()->with('taxonomy.collections')->whereKey(array_values($termIds))->get() as $term) {
            $termsById[$term->id] = $term;
        }
        $this->rules($items, 'items', 1, $rules, $count, $user, $existingEntries, $existingTerms, $existingTaxonomies, $existingCollections, $entriesById, $termsById);
        $validator = Validator::make(['items' => $items], $rules);
        $validator->after(function (ValidatorInstance $validator) use ($count): void {
            if ($count > self::MAX_ITEMS) {
                $validator->errors()->add('items', 'A menu holds '.self::MAX_ITEMS.' links at most.');
            }
        });
        $validator->validate();

        DB::transaction(function () use ($menu, $items, $expected): void {
            // Only if nobody saved in between: the version check and the count up are one
            // statement, which holds the menu's row until the new tree is in.
            Versioned::update($menu, $expected, ['updated_at' => $menu->freshTimestamp()]);
            // Unhooked from their parents first, so no row is deleted by a
            // cascade while the statement runs: MySQL's ordered delete (the
            // relation is ordered) left all but the first branch behind.
            $old = MenuItem::query()->where('menu_id', $menu->id);
            (clone $old)->whereNotNull('parent_id')->update(['parent_id' => null]);
            $old->delete();
            $this->create($menu, $items, null);
        });
        $menu->unsetRelation('items');
        $this->menus->flush();
        $this->activity->record('updated', 'menu', $menu, $menu->title, ['note' => $count.' '.($count === 1 ? 'link' : 'links')]);
        MenuSaved::dispatch($menu);
    }

    /**
     * @param  array<mixed>  $items
     * @param  array<string, list<mixed>>  $rules
     * @param  list<int>  $existingEntries
     * @param  list<int>  $existingTerms
     * @param  list<int>  $existingTaxonomies
     * @param  list<int>  $existingCollections
     * @param  array<int, Entry>  $entriesById
     * @param  array<int, Term>  $termsById
     */
    private function rules(array $items, string $path, int $depth, array &$rules, int &$count, ?Authorizable $user = null, array $existingEntries = [], array $existingTerms = [], array $existingTaxonomies = [], array $existingCollections = [], array $entriesById = [], array $termsById = []): void
    {
        foreach ($items as $index => $item) {
            $count++;
            $key = "{$path}.{$index}";
            $rules[$key] = ['array'];
            // One target: an entry, a term's page (with a collection: its page there), a listing page, a taxonomy's index page (with a collection: its index there) or an address.
            $targets = ["{$key}.entry_id", "{$key}.term_id", "{$key}.taxonomy_id", "{$key}.collection_id", "{$key}.url"];
            $others = fn (string $target, string ...$also): string => 'prohibits:'.implode(',', array_diff($targets, [$target, ...$also]));
            $existingTaxonomy = is_array($item) && is_numeric($item['taxonomy_id'] ?? null) && in_array((int) $item['taxonomy_id'], $existingTaxonomies, true);
            $existingCollection = is_array($item) && is_numeric($item['collection_id'] ?? null) && in_array((int) $item['collection_id'], $existingCollections, true);
            $rules["{$key}.entry_id"] = ['required_without_all:'.implode(',', array_diff($targets, ["{$key}.entry_id"])), 'nullable', $others("{$key}.entry_id"), 'integer',
                function (string $attribute, mixed $value, \Closure $fail) use ($user, $existingEntries, $entriesById): void {
                    if (! is_numeric($value)) {
                        return;
                    }
                    $entry = $entriesById[(int) $value] ?? null;
                    if ($entry === null) {
                        $fail(__('The selected entry is invalid.'));

                        return;
                    }
                    if (in_array($entry->id, $existingEntries, true)) {
                        return;
                    }
                    if ($entry->trashed() || $entry->collection->trashed()) {
                        $fail(__('The selected entry is invalid.'));

                        return;
                    }
                    if ($user !== null && ! Access::entries($user, 'view', $entry->collection) && ! ($entry->collection->route !== null && $entry->mainTranslation()?->isLive() === true)) {
                        $fail(__('You do not have permission to link to that entry.'));
                    }
                }];
            $rules["{$key}.term_id"] = ['nullable', $others("{$key}.term_id", "{$key}.collection_id"), 'integer',
                function (string $attribute, mixed $value, \Closure $fail) use ($user, $existingTerms, $termsById): void {
                    if (! is_numeric($value)) {
                        return;
                    }
                    $term = $termsById[(int) $value] ?? null;
                    if ($term === null) {
                        $fail(__('The selected term is invalid.'));

                        return;
                    }
                    if (in_array($term->id, $existingTerms, true)) {
                        return;
                    }
                    if ($term->trashed() || $term->taxonomy->trashed()) {
                        $fail(__('The selected term is invalid.'));

                        return;
                    }
                    if ($user !== null && ! Access::terms($user, 'view', $term->taxonomy) && ! $term->taxonomy->hasTermPages()) {
                        $fail(__('You do not have permission to link to that term.'));
                    }
                }];
            $rules["{$key}.taxonomy_id"] = ['nullable', $others("{$key}.taxonomy_id", "{$key}.collection_id"), 'integer', $existingTaxonomy ? Rule::exists((new Taxonomy)->getTable(), 'id') : Rule::exists((new Taxonomy)->getTable(), 'id')->whereNull('deleted_at'),
                function (string $attribute, mixed $value, \Closure $fail) use ($item): void {
                    // A taxonomy's index page: the shared one, or a collection's, when it's on.
                    $taxonomy = is_numeric($value) ? Taxonomy::query()->find((int) $value) : null;
                    $collection = is_array($item) && is_numeric($item['collection_id'] ?? null) ? Collection::query()->find((int) $item['collection_id']) : null;
                    if ($taxonomy !== null && (is_array($item) && is_numeric($item['collection_id'] ?? null) ? $collection === null || ! $taxonomy->hasIndexPage($collection) : ! $taxonomy->hasIndexPage())) {
                        $fail(__('That index page is switched off.'));
                    }
                }];
            $rules["{$key}.collection_id"] = ['nullable', $others("{$key}.collection_id", "{$key}.term_id", "{$key}.taxonomy_id"), 'integer', $existingCollection ? Rule::exists((new Collection)->getTable(), 'id') : Rule::exists((new Collection)->getTable(), 'id')->whereNull('deleted_at'),
                function (string $attribute, mixed $value, \Closure $fail) use ($item, $termsById): void {
                    // A term's page in a collection: only where its taxonomy's terms have pages.
                    $term = is_array($item) && is_numeric($item['term_id'] ?? null) ? ($termsById[(int) $item['term_id']] ?? null) : null;
                    if ($term !== null && ! $term->trashed() && is_numeric($value) && ! $term->taxonomy->collections()->wherePivot('term_pages', true)->whereKey((int) $value)->exists()) {
                        $fail(__('Its terms have no pages in that collection.'));
                    }
                }];
            $rules["{$key}.url"] = ['nullable', $others("{$key}.url"), 'string', 'max:2048', SafeUrl::rule()];
            $rules["{$key}.labels"] = ['nullable', 'array'];
            foreach (Locales::all() as $locale) {
                $rules["{$key}.labels.{$locale}"] = ['nullable', 'string', 'max:255'];
            }
            // An address has no title to fall back on.
            $rules["{$key}.labels.".Locales::default()][] = "required_with:{$key}.url";
            $rules["{$key}.query"] = ['nullable', 'string', 'max:500', function (string $attribute, mixed $value, \Closure $fail) use ($item): void {
                if (! is_array($item) || ! is_numeric($item['collection_id'] ?? null) || is_numeric($item['term_id'] ?? null) || is_numeric($item['taxonomy_id'] ?? null)) {
                    $fail(__('Only a link to a listing page takes filters.'));
                } elseif (self::queryString($value) === null) {
                    $fail(__('Write the filters as on the listing page\'s address: listing_type=for-sale&city=jakarta.'));
                }
            }];
            $rules["{$key}.new_tab"] = ['nullable', 'boolean'];
            $rules["{$key}.children"] = $depth >= self::MAX_DEPTH ? ['prohibited'] : ['nullable', 'array', 'list'];
            $children = is_array($item) && is_array($item['children'] ?? null) ? $item['children'] : [];
            if ($depth < self::MAX_DEPTH && $children !== []) {
                $this->rules($children, "{$key}.children", $depth + 1, $rules, $count, $user, $existingEntries, $existingTerms, $existingTaxonomies, $existingCollections, $entriesById, $termsById);
            }
        }
    }

    /**
     * Collect unique positive entry and term IDs across the menu tree for batch authorization lookup.
     *
     * @param  array<mixed>  $items
     * @param  array<int, int>  $entryIds
     * @param  array<int, int>  $termIds
     */
    private static function collectTargetIds(array $items, int $depth, array &$entryIds, array &$termIds): void
    {
        foreach ($items as $item) {
            if (! is_array($item)) {
                continue;
            }
            if (is_numeric($item['entry_id'] ?? null) && (int) $item['entry_id'] > 0) {
                $id = (int) $item['entry_id'];
                $entryIds[$id] = $id;
            }
            if (is_numeric($item['term_id'] ?? null) && (int) $item['term_id'] > 0) {
                $id = (int) $item['term_id'];
                $termIds[$id] = $id;
            }
            $children = is_array($item['children'] ?? null) ? $item['children'] : [];
            if ($depth < self::MAX_DEPTH && $children !== []) {
                self::collectTargetIds($children, $depth + 1, $entryIds, $termIds);
            }
        }
    }

    /**
     * A listing link's filters as kept: a query string without its "?",
     * re-encoded ("a=1&b[]=x"); null when there are none, or it isn't one.
     */
    public static function queryString(mixed $value): ?string
    {
        if (! is_string($value) || trim(ltrim(trim($value), '?')) === '') {
            return null;
        }
        $value = ltrim(trim($value), '?');
        if (str_contains($value, '#') || preg_match('/\s/', $value) === 1) {
            return null;
        }
        parse_str($value, $parameters);
        $query = http_build_query($parameters, '', '&', PHP_QUERY_RFC3986);

        return $query === '' ? null : $query;
    }

    /** @param array<mixed> $items */
    private function create(Menu $menu, array $items, ?int $parent): void
    {
        foreach (array_values($items) as $position => $item) {
            if (! is_array($item)) {
                continue;
            }
            $entry = $item['entry_id'] ?? null;
            $term = $item['term_id'] ?? null;
            $taxonomy = $item['taxonomy_id'] ?? null;
            $collection = $item['collection_id'] ?? null;
            $labels = array_filter(is_array($item['labels'] ?? null) ? $item['labels'] : [], fn (mixed $label): bool => is_string($label) && trim($label) !== '');
            $created = $menu->items()->create([
                'parent_id' => $parent,
                'sort_order' => $position,
                'entry_id' => is_numeric($entry) ? (int) $entry : null,
                'term_id' => is_numeric($term) ? (int) $term : null,
                'taxonomy_id' => is_numeric($taxonomy) ? (int) $taxonomy : null,
                'collection_id' => is_numeric($collection) ? (int) $collection : null,
                'url' => is_string($item['url'] ?? null) && trim($item['url']) !== '' ? trim($item['url']) : null,
                'labels' => array_map(trim(...), $labels),
                'new_tab' => ($item['new_tab'] ?? false) === true,
                'query_string' => is_numeric($collection) && ! is_numeric($term) && ! is_numeric($taxonomy) ? self::queryString($item['query'] ?? null) : null,
            ]);
            $this->create($menu, is_array($item['children'] ?? null) ? $item['children'] : [], $created->id);
        }
    }
}
