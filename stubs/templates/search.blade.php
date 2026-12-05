{{--
    The search page, /search?q=… (starter template). Gets $page (Cms::page()), $query, $results (a paginator of
    EntryTranslations), $collection (the collection shown, ?collection=), $title and $locale. Search pages are never
    indexed. The box lists results as one types; the results component shows the count, a filter by collection,
    excerpts with the words marked, "Did you mean" and tips when nothing is found (see the CMS's search docs).
--}}
@extends('cms.layout', ['seoTitle' => $title])

@section('content')
    <header class="page-header">
        <h1>{{ __('Search') }}</h1>
        <x-sunrice-cms::search-box :value="$query" :label="__('Search the site')" :placeholder="__('Search the site')" :button="__('Search')" :autofocus="$query === ''" />
    </header>

    <x-sunrice-cms::search-results :results="$results" :query="$query" />
@endsection
