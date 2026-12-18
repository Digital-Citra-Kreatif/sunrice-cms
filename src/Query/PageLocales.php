<?php

declare(strict_types=1);

namespace Sunrice\Cms\Query;

use Closure;
use Illuminate\Database\Eloquent\Builder;
use Sunrice\Cms\Models\EntryTranslation;

/** @internal Which language versions of a paginated list reach a given page. */
final class PageLocales
{
    /**
     * Count all locales in one statement using the queries that render their lists.
     *
     * @param  list<string>  $locales
     * @param  Closure(string): Builder<EntryTranslation>  $entries
     * @return list<string>
     */
    public static function withPage(array $locales, int $page, int $perPage, Closure $entries): array
    {
        $counts = null;
        foreach ($locales as $locale) {
            $query = $entries($locale)->toBase()
                ->reorder()->select([])->selectRaw('? as listing_locale, count(*) as entry_count', [$locale]);
            $counts = $counts === null ? $query : $counts->unionAll($query);
        }
        if ($counts === null) {
            return [];
        }

        $needed = ($page - 1) * $perPage + 1;
        /** @var array<string, int|numeric-string> $totals */
        $totals = $counts->pluck('entry_count', 'listing_locale')->all();

        return array_keys(array_filter($totals, fn (int|string $total): bool => $total >= $needed));
    }
}
