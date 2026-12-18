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
}
