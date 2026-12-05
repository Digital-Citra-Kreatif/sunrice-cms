{{--
    The live results under <x-sunrice-cms::search-box> (/search/suggestions): one role="option" per result, its
    data-url the page it opens. Gets $results (Site\SearchResult, title and excerpt escaped with the words in <mark>),
    $query, $count, $locale. Copy it to resources/views/cms/search-suggestions.blade.php to change it.
--}}
@foreach ($results as $result)
    <li class="sunrice-search-box__option" role="option" aria-selected="false" data-url="{{ $result->url }}">
        <a class="sunrice-search-box__link" href="{{ $result->url }}" tabindex="-1">
            @if ($result->image)
                <img class="sunrice-search-box__image" src="{{ $result->thumbnail() }}" alt="" width="40" height="40" loading="lazy" decoding="async">
            @endif
            <span class="sunrice-search-box__text">
                <span class="sunrice-search-box__title">{{ $result->title }}</span>
                <span class="sunrice-search-box__type">{{ $result->type }}</span>
            </span>
        </a>
    </li>
@endforeach
