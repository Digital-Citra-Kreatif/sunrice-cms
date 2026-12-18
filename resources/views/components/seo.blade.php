{{--
    The page head's SEO tags. On the CMS's pages: <x-sunrice-cms::seo /> (the page shown),
    or name it: :entry="$entry" :preview="$preview", :term="$term", :collection="$collection" (its listing page).
    On the app's own pages: title="Contact". Any page: title (instead of the page's), default-title (when the
    page has no SEO title of its own), description, noindex, author (an article's author for structured data: a name,
    or a node like ['@type' => 'Person', 'name' => …, 'url' => …]; default: who publishes the site).
    Structured data (JSON-LD) follows; :schema="[[ '@type' => 'Event', … ]]" adds nodes of the template's own.
    Plugins adjust both with Cms::seoUsing() and Cms::structuredDataUsing().
    With a site icon (Settings → Site), its <link rel="icon"> and <link rel="apple-touch-icon"> tags come first
    (SiteSettings::iconLinks()); without one, none, and the app's public/favicon.ico is what browsers ask for.
--}}
@props(['entry' => null, 'term' => null, 'collection' => null, 'preview' => false, 'title' => null, 'defaultTitle' => null, 'description' => null, 'noindex' => false, 'schema' => [], 'author' => null])
@php
    $listing = is_string($collection) ? \Sunrice\Cms\Models\Collection::query()->where('handle', $collection)->first() : $collection;
    $seo = \Sunrice\Cms\Support\Seo::adjust(match (true) {
        $term !== null => \Sunrice\Cms\Support\Seo::forTerm($term),
        $entry !== null => \Sunrice\Cms\Support\Seo::for($entry, $preview),
        $listing !== null => \Sunrice\Cms\Support\Seo::forListing($listing, \Sunrice\Cms\Support\Locales::current()),
        default => \Sunrice\Cms\Support\Seo::forPage(\Sunrice\Cms\Site\Page::current(), $title),
    }, $title, $description, $defaultTitle, (bool) $noindex);
    $baseTitle = $seo['title'];
    $seo = \Sunrice\Cms\Support\Seo::extend($seo, \Sunrice\Cms\Site\Page::current());
    // Preserve a hook's explicit title, and use the site name when the page has no title.
    $shareTitle = $seo['title'] === $baseTitle && $seo['page_title'] !== '' && ! config('sunrice-cms.seo.brand_share_titles')
        ? $seo['page_title']
        : $seo['title'];
@endphp
<title>{{ $seo['title'] }}</title>
@foreach (app(\Sunrice\Cms\Settings\SiteSettings::class)->iconLinks() as $icon)
<link {{ new \Illuminate\View\ComponentAttributeBag(array_filter($icon, fn ($value) => $value !== null)) }}>
@endforeach
@if ($seo['description'])
<meta name="description" content="{{ $seo['description'] }}">
@endif
@if ($seo['noindex'])
<meta name="robots" content="{{ $seo['robots'] ?? 'noindex' }}">
@endif
@if ($seo['canonical'])
<link rel="canonical" href="{{ $seo['canonical'] }}">
@endif
@foreach ($seo['alternates'] as $locale => $url)
<link rel="alternate" hreflang="{{ str_replace('_', '-', $locale) }}" href="{{ $url }}">
@endforeach
<meta property="og:type" content="{{ $seo['type'] }}">
<meta property="og:site_name" content="{{ $seo['site_name'] }}">
<meta property="og:locale" content="{{ \Sunrice\Cms\Support\Seo::ogLocale($seo['locale']) }}">
@foreach (array_keys($seo['alternates']) as $locale)
@if ($locale !== 'x-default' && $locale !== $seo['locale'])
<meta property="og:locale:alternate" content="{{ \Sunrice\Cms\Support\Seo::ogLocale($locale) }}">
@endif
@endforeach
<meta property="og:title" content="{{ $shareTitle }}">
@if ($seo['description'])
<meta property="og:description" content="{{ $seo['description'] }}">
@endif
@if ($seo['image'])
<meta property="og:image" content="{{ $seo['image'] }}">
@if ($seo['image_width'] && $seo['image_height'])
<meta property="og:image:width" content="{{ $seo['image_width'] }}">
<meta property="og:image:height" content="{{ $seo['image_height'] }}">
@endif
@if ($seo['image_alt'])
<meta property="og:image:alt" content="{{ $seo['image_alt'] }}">
@endif
@endif
@if ($seo['canonical'])
<meta property="og:url" content="{{ $seo['canonical'] }}">
@endif
@if ($seo['published_time'])
<meta property="article:published_time" content="{{ $seo['published_time'] }}">
@endif
@if ($seo['modified_time'])
<meta property="article:modified_time" content="{{ $seo['modified_time'] }}">
@endif
@foreach ($seo['meta'] as $property => $contents)
@foreach ((array) $contents as $content)
<meta property="{{ $property }}" content="{{ $content }}">
@endforeach
@endforeach
<meta name="twitter:card" content="{{ $seo['image'] ? 'summary_large_image' : 'summary' }}">
@if ($seo['twitter'])
<meta name="twitter:site" content="{{ $seo['twitter'] }}">
@endif
<meta name="twitter:title" content="{{ $shareTitle }}">
@if ($seo['description'])
<meta name="twitter:description" content="{{ $seo['description'] }}">
@endif
@if ($seo['image'])
<meta name="twitter:image" content="{{ $seo['image'] }}">
@if ($seo['image_alt'])
<meta name="twitter:image:alt" content="{{ $seo['image_alt'] }}">
@endif
@endif
@if (app(\Sunrice\Cms\Settings\SiteSettings::class)->structuredData)
<script type="application/ld+json">{!! \Sunrice\Cms\Support\StructuredData::json(\Sunrice\Cms\Support\StructuredData::graph(\Sunrice\Cms\Site\Page::current(), array_values($schema), $author, $seo)) !!}</script>
@endif
