<?php

declare(strict_types=1);

namespace Sunrice\Cms\Site;

use Illuminate\Database\Eloquent\Builder;
use Sunrice\Cms\Models\Collection;
use Sunrice\Cms\Models\EntryTranslation;
use Sunrice\Cms\Models\Term;

/** @internal The entries listed on a shared or collection-specific term page. */
final readonly class TermListing
{
    public const PER_PAGE = 10;

    /** @var list<int> */
    private array $termIds;

    public function __construct(Term $term, private ?Collection $collection)
    {
        $this->termIds = [$term->id, ...($term->taxonomy->hierarchical ? $term->descendantIds() : [])];
    }

    /** @return Builder<EntryTranslation> */
    public function entries(string $locale): Builder
    {
        return app(EntryVisibility::class)->apply(EntryTranslation::query()->live()->shownIn($locale))
            ->when($this->collection !== null, fn ($q) => $q->where('collection_id', $this->collection?->id))
            ->whereHas('entry.terms', fn ($q) => $q->whereIn('sunrice_terms.id', $this->termIds));
    }
}
