<?php

declare(strict_types=1);

namespace Sunrice\Cms\Site;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\View;
use Sunrice\Cms\Support\Locales;

/**
 * The live results under <x-sunrice-cms::search-box>:
 * GET /search/suggestions?q=…&locale=id[&collection=blog,help][&format=html].
 * The first few results (`search.suggestions.limit`) as JSON (`results`,
 * and `html` rendered with cms.search-suggestions or the CMS's own), how
 * many there are in all, and when nothing matches a corrected search that
 * finds something (`suggestion`). Only what the search page would show
 * this visitor; rate-limited on its own (`search.suggestions.per_minute`),
 * never cached by browsers or the page cache, never indexed.
 *
 * @internal
 */
final class SearchSuggestionsController
{
    /** Fewer characters aren't searched yet. */
    public const MIN = 2;

    public function __invoke(Request $request, Search $search): JsonResponse|Response
    {
        abort_unless(Search::enabled() && filter_var(config('sunrice-cms.search.suggestions.enabled', true), FILTER_VALIDATE_BOOL), 404);
        $headers = ['Cache-Control' => 'no-store, private', 'X-Robots-Tag' => 'noindex, nofollow', 'Vary' => 'Accept'];
        if (! SearchLimit::hit($request, suggestions: true)) {
            return response()->json(['message' => __('sunrice-cms::site.search.too_many')], 429, $headers);
        }
        $locale = $request->query('locale');
        $locale = is_string($locale) && Locales::has($locale) ? $locale : Locales::default();
        app()->setLocale($locale);
        $query = Search::queryFrom($request);
        $asked = $request->query(Search::FILTER);
        $handles = $search->handles();
        $collections = is_string($asked) && $asked !== '' ? array_values(array_intersect($handles, array_map(trim(...), explode(',', $asked)))) : null;
        if ($collections === []) {
            $collections = null;
        }
        $limit = config('sunrice-cms.search.suggestions.limit', 5);
        $limit = is_numeric($limit) ? max(1, min(10, (int) $limit)) : 5;

        $view = View::exists('cms.search-suggestions') ? 'cms.search-suggestions' : 'sunrice-cms::search-suggestions';
        if (mb_strlen($query) < self::MIN) {
            $data = ['query' => $query, 'count' => 0, 'message' => '', 'url' => null, 'more' => '', 'suggestion' => null, 'suggestion_url' => null, 'suggestion_message' => null];
            if ($request->query('format') === 'html') {
                return response('', 200, ['Content-Type' => 'text/html; charset=UTF-8'] + $headers);
            }

            return response()->json([...$data, 'results' => [], 'html' => ''], 200, $headers);
        }
        $results = $search->entries($query, $collections, $limit, $locale, pageName: 'suggestions_page');
        $count = $results->total();
        $items = SearchResult::many($results->items(), $query, $locale, 100);
        $suggestion = $count === 0 ? $search->suggest($query, $collections, $locale) : null;
        $searchUrl = fn (string $q): string => Search::url($locale).'?'.http_build_query(array_filter([Search::NAME => $q, Search::FILTER => $collections !== null && count($collections) === 1 ? $collections[0] : null]));
        $data = [
            'query' => $query,
            'count' => $count,
            'message' => trans_choice('sunrice-cms::site.search.count', $count, ['count' => $count, 'query' => $query]),
            'url' => $searchUrl($query),
            'more' => $count > count($items) ? __('sunrice-cms::site.search.all_results', ['count' => $count]) : __('sunrice-cms::site.search.see_results'),
            'suggestion' => $suggestion,
            'suggestion_url' => $suggestion === null ? null : $searchUrl($suggestion),
            'suggestion_message' => $suggestion === null ? null : __('sunrice-cms::site.search.did_you_mean', ['query' => $suggestion]),
        ];
        $html = (string) response()->view($view, ['results' => $items, 'query' => $query, 'locale' => $locale] + $data)->getContent();
        if ($request->query('format') === 'html') {
            return response($html, 200, ['Content-Type' => 'text/html; charset=UTF-8'] + $headers);
        }
        $data['results'] = array_map(fn (SearchResult $result): array => [
            'title' => $result->plainTitle(),
            'url' => $result->url,
            'type' => $result->type,
            'collection' => $result->collection,
            'image' => $result->thumbnail(),
        ], $items);
        $data['html'] = $html;

        return response()->json($data, 200, $headers);
    }
}
