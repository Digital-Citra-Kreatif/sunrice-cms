{{--
    <x-sunrice-cms::search-results> (View\Components\SearchResults): count, filter by collection, results, page links,
    "Did you mean" and, when nothing matches, tips, Clear search and popular searches. With a slot, the markup is yours.
--}}
@php($total = $results->total())
<div {{ $attributes->class(['sunrice-search-results', 'sunrice-search-results--empty' => $query !== '' && $total === 0]) }}>
    @if (! $slot->isEmpty())
        {{ $slot }}
    @elseif ($query === '')
        @if ($popular !== [])
            <div class="sunrice-search-results__start">
                <h2 class="sunrice-search-results__popular-title">{{ __('sunrice-cms::site.search.popular') }}</h2>
                <ul class="sunrice-search-results__popular">
                    @foreach ($popular as $item)
                        <li><a class="sunrice-search-results__filter" href="{{ $item['url'] }}">{{ $item['query'] }}</a></li>
                    @endforeach
                </ul>
            </div>
        @endif
    @else
        @if ($total > 0)
            <p class="sunrice-search-results__count" role="status">{{ trans_choice('sunrice-cms::site.search.results', $total, ['count' => $total, 'query' => $query]) }}</p>
        @endif

        @if ($filters !== [])
            <nav class="sunrice-search-results__nav" aria-label="{{ __('sunrice-cms::site.search.filter') }}">
                <ul class="sunrice-search-results__filters">
                    @foreach ($filters as $link)
                        <li>
                            <a class="sunrice-search-results__filter" href="{{ $link['url'] }}"@if ($link['current']) aria-current="page"@endif @if ($link['handle'] !== null) data-collection="{{ $link['handle'] }}"@endif>
                                {{ $link['title'] }} <span class="sunrice-search-results__filter-count">{{ $link['count'] }}</span>
                            </a>
                        </li>
                    @endforeach
                </ul>
            </nav>
        @endif

        @if ($items !== [])
            <ol class="sunrice-search-results__list" start="{{ $results->firstItem() ?? 1 }}">
                @foreach ($items as $item)
                    <li class="sunrice-search-result" data-collection="{{ $item->collection }}">
                        @if ($images && $item->image)
                            <img class="sunrice-search-result__image" src="{{ $item->thumbnail() }}" alt="" width="{{ \Sunrice\Cms\Site\SearchResult::IMAGE_SIZE }}" height="{{ \Sunrice\Cms\Site\SearchResult::IMAGE_SIZE }}" loading="lazy" decoding="async">
                        @endif
                        <div class="sunrice-search-result__body">
                            <p class="sunrice-search-result__type">{{ $item->type }}</p>
                            <h2 class="sunrice-search-result__title"><a href="{{ $item->url }}">{{ $item->title }}</a></h2>
                            @if ($excerpt > 0 && (string) $item->excerpt !== '')
                                <p class="sunrice-search-result__excerpt">{{ $item->excerpt }}</p>
                            @endif
                        </div>
                    </li>
                @endforeach
            </ol>

            @if ($results->hasPages())
                <nav class="sunrice-search-results__pages" aria-label="{{ __('sunrice-cms::site.search.pages') }}">
                    @if ($results->previousPageUrl())
                        <a class="sunrice-search-results__previous" href="{{ $results->previousPageUrl() }}" rel="prev">{{ __('sunrice-cms::site.previous') }}</a>
                    @else
                        <span></span>
                    @endif
                    <span class="sunrice-search-results__page">{{ __('sunrice-cms::site.search.page', ['page' => $results->currentPage(), 'pages' => $results->lastPage()]) }}</span>
                    @if ($results->nextPageUrl())
                        <a class="sunrice-search-results__next" href="{{ $results->nextPageUrl() }}" rel="next">{{ __('sunrice-cms::site.next') }}</a>
                    @else
                        <span></span>
                    @endif
                </nav>
            @endif
        @else
            <div class="sunrice-search-results__empty">
                <h2 class="sunrice-search-results__empty-title">{{ __('sunrice-cms::site.search.none', ['query' => $query]) }}</h2>
                @if ($suggestion !== null)
                    <p class="sunrice-search-results__suggestion">{{ __('sunrice-cms::site.search.did_you_mean_prefix') }} <a href="{{ $suggestionUrl }}">{{ $suggestion }}</a>?</p>
                @endif
                <ul class="sunrice-search-results__tips">
                    <li>{{ __('sunrice-cms::site.search.tip_spelling') }}</li>
                    <li>{{ __('sunrice-cms::site.search.tip_fewer') }}</li>
                    <li>{{ __('sunrice-cms::site.search.tip_general') }}</li>
                </ul>
                <p><a class="sunrice-search-results__clear" href="{{ $clearUrl }}">{{ __('sunrice-cms::site.search.clear') }}</a></p>
                @if ($popular !== [])
                    <h3 class="sunrice-search-results__popular-title">{{ __('sunrice-cms::site.search.popular') }}</h3>
                    <ul class="sunrice-search-results__popular">
                        @foreach ($popular as $item)
                            <li><a class="sunrice-search-results__filter" href="{{ $item['url'] }}">{{ $item['query'] }}</a></li>
                        @endforeach
                    </ul>
                @endif
            </div>
        @endif
    @endif
</div>
@if ($styles){{ \Sunrice\Cms\View\Components\SearchAssets::style() }}@endif
