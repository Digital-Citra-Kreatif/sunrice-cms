<?php

declare(strict_types=1);

namespace Sunrice\Cms\Site;

use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\View;

/**
 * The search page: /search?q=… and /{locale}/search (from the site's
 * fallback, so the app's own routes come first), rendered with cms.search
 * or the CMS's plain one. ?collection=blog shows one collection's results
 * (among those searched). Never indexed, nor kept by the page cache.
 *
 * @internal
 */
final class SearchController
{
    public function __invoke(Request $request, Search $search, string $locale): Response
    {
        abort_unless(SearchLimit::hit($request), 429);
        app()->setLocale($locale);
        $query = Search::queryFrom($request);
        $filter = $request->query(Search::FILTER);
        $filter = is_string($filter) && $filter !== '' && in_array($filter, $search->handles(), true) ? $filter : null;
        $results = $search->entries($query, $filter === null ? null : [$filter], locale: $locale);
        abort_if($results->currentPage() > 1 && $results->isEmpty(), 404);
        $view = View::exists('cms.search') ? 'cms.search' : 'sunrice-cms::search';
        $page = (new Page(Page::SEARCH, $locale, $view, pageNumber: $results->currentPage()))->share();

        return response()->view($page->view, [
            'page' => $page,
            'query' => $query,
            'results' => $results,
            'collection' => $filter,
            'title' => $query === '' ? __('sunrice-cms::site.search.title') : __('sunrice-cms::site.search.title_query', ['query' => $query]),
            'locale' => $locale,
        ])->header('X-Robots-Tag', 'noindex, follow');
    }
}
