<?php

declare(strict_types=1);

namespace Sunrice\Cms\Site;

use Illuminate\Database\Eloquent\Builder;
use Sunrice\Cms\Models\Collection;
use Sunrice\Cms\Models\EntryTranslation;

/**
 * A collection's listing page in a language, as Site::listing() finds it.
 *
 * @internal
 */
final readonly class Listing
{
    public function __construct(public Collection $collection, public string $locale) {}

    /** @return Builder<EntryTranslation> */
    public function entries(): Builder
    {
        return app(EntryVisibility::class)->apply(EntryTranslation::query()->live())
            ->where('collection_id', $this->collection->id)->shownIn($this->locale);
    }

    public static function perPage(Collection $collection): int
    {
        return max(1, min(100, $collection->per_page));
    }

    /**
     * The locales on which the requested page exists. Count all translations
     * in one statement using the same visibility and fallback as the listing.
     *
     * @param  list<string>  $locales
     * @return list<string>
     */
    public static function localesWithPage(Collection $collection, array $locales, int $page): array
    {
        $counts = null;
        foreach ($locales as $locale) {
            $query = (new self($collection, $locale))->entries()->toBase()
                ->reorder()->select([])->selectRaw('? as listing_locale, count(*) as entry_count', [$locale]);
            $counts = $counts === null ? $query : $counts->unionAll($query);
        }
        if ($counts === null) {
            return [];
        }

        $needed = ($page - 1) * self::perPage($collection) + 1;
        /** @var array<string, int|numeric-string> $totals */
        $totals = $counts->pluck('entry_count', 'listing_locale')->all();

        return array_keys(array_filter($totals, fn (int|string $total): bool => $total >= $needed));
    }
}
