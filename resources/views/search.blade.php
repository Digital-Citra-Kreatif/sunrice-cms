{{-- The CMS's plain search page, until the app has its own: resources/views/cms/search.blade.php. --}}
<!doctype html>
<html lang="{{ str_replace('_', '-', $locale) }}" dir="{{ \Sunrice\Cms\Support\Locales::dir($locale) }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <x-sunrice-cms::seo :title="$title" />
    <style nonce="{{ cms_nonce() }}">body{font:16px/1.6 system-ui,sans-serif;max-width:42rem;margin:3rem auto;padding:0 1rem;color:#1a1a1a}h1{line-height:1.2}:where(a){color:#0b57d0}.sunrice-search-box{margin-block:1rem 1.5rem}</style>
    <x-sunrice-cms::code place="head" />
</head>
<body class="{{ \Sunrice\Cms\Content::bodyClass() }}">
    <x-sunrice-cms::code place="body-start" />
    <h1>{{ __('sunrice-cms::site.search.title') }}</h1>
    <x-sunrice-cms::search-box :value="$query" :autofocus="$query === ''" />
    <x-sunrice-cms::search-results :results="$results" :query="$query" />
    <x-sunrice-cms::code place="body-end" />
</body>
</html>
