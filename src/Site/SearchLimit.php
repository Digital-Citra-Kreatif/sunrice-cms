<?php

declare(strict_types=1);

namespace Sunrice\Cms\Site;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\RateLimiter;

/**
 * How often visitors may search: the search page (`search.per_minute` per
 * IP address, `search.per_minute_global` for everyone together) and the
 * live results, counted apart since they come as one types
 * (`search.suggestions.per_minute`, `search.suggestions.per_minute_global`).
 *
 * @internal
 */
final class SearchLimit
{
    /** Counts this request; false when one of the limits is already reached (answer 429). */
    public static function hit(Request $request, bool $suggestions = false): bool
    {
        $limits = $suggestions
            ? ['sunrice-search-live|'.$request->ip() => self::limit('suggestions.per_minute', 60), 'sunrice-search-live|all' => self::limit('suggestions.per_minute_global', 600)]
            : ['sunrice-search|'.$request->ip() => self::limit('per_minute', 30), 'sunrice-search|all' => self::limit('per_minute_global', 300)];
        foreach ($limits as $key => $limit) {
            if (RateLimiter::tooManyAttempts($key, $limit)) {
                return false;
            }
        }
        foreach (array_keys($limits) as $key) {
            RateLimiter::hit($key, 60);
        }

        return true;
    }

    private static function limit(string $key, int $default): int
    {
        $limit = config("sunrice-cms.search.{$key}", $default);

        return is_numeric($limit) ? max(1, (int) $limit) : $default;
    }
}
