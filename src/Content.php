<?php

declare(strict_types=1);

namespace Sunrice\Cms;

use Closure;
use Illuminate\Contracts\Auth\Access\Authorizable;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Builder;
use Sunrice\Admin\Media\Media;
use Sunrice\Cms\Admin\EntryLinks;
use Sunrice\Cms\Editor\EditorCard;
use Sunrice\Cms\Editor\EditorCards;
use Sunrice\Cms\Models\EntryTranslation;
use Sunrice\Cms\Models\Taxonomy;
use Sunrice\Cms\Models\Term;
use Sunrice\Cms\Models\TermTranslation;
use Sunrice\Cms\Query\EntryQuery;
use Sunrice\Cms\Settings\SiteSettings;
use Sunrice\Cms\Site\EntryVisibility;
use Sunrice\Cms\Site\Page;
use Sunrice\Cms\Site\SeoHooks;
use Sunrice\Cms\Site\SiteHooks;
use Sunrice\Cms\Site\TaxonomyUrls;
use Sunrice\Cms\Support\ContentData;

/**
 * The CMS for templates, also as the `Cms` alias when the app doesn't use
 * that name. In a Blade view:
 *
 *     Cms::entries('articles')->latest()->limit(3)->get()  // live articles
 *     $article->url(), $article->title
 *     Cms::global('contact')['phone']
 *     Cms::menu('main')  // [['label' => …, 'url' => …, 'new_tab' => …, 'children' => […]], …]
 *     <body class="{{ Cms::bodyClass('dark') }}">
 *
 *     <nav>@foreach (Cms::localeUrls() as $locale => $url) … @endforeach</nav>
 *     <html lang="{{ str_replace('_', '-', app()->getLocale()) }}" dir="{{ Cms::dir() }}">
 *     Cms::site()->name()
 *     Cms::toData(Cms::entries('places')->get(), ['location'])  // plain arrays for a script
 *
 * The same as functions: cms_entries(), cms_menu(), cms_global(),
 * cms_locale_urls(), cms_body_class(), cms_page(), cms_dir(); and `<body @bodyClass>`.
 * In a service provider's boot(), hooks for every page:
 *
 *     Cms::resolveTemplateUsing(fn (Page $page): ?string => $page->collection?->handle === 'shop' ? 'shop.product' : null);
 *     Cms::bodyClassUsing(fn (Page $page): array => $page->home ? ['landing'] : []);
 *
 * @phpstan-import-type EntryData from EntryTranslation
 * @phpstan-import-type TermData from Term
 * @phpstan-import-type MediaData from Media
 *
 * @api
 */
final class Content
{
    /** Live entries of some collections (all when none given), in the current language. */
    public static function entries(string ...$collections): EntryQuery
    {
        return new EntryQuery(array_values($collections));
    }

    /**
     * A menu's links in the current language: label, url, new_tab, children.
     *
     * @return list<array{label: string, url: string, new_tab: bool, children: list<mixed>}>
     */
    public static function menu(string $handle): array
    {
        return app(Menus::class)->get($handle);
    }

    /**
     * A global set's values in the current language.
     *
     * @return array<mixed>
     */
    public static function global(string $handle): array
    {
        return app(Globals::class)->get($handle, Support\Locales::current());
    }

    /** The CMS page being shown (entry, listing or term page), or null on the app's own pages. */
    public static function page(): ?Page
    {
        return Page::current();
    }

    /**
     * The direction a language is written in, 'ltr' or 'rtl' (config
     * sunrice-cms.rtl_locales; null: the app's locale, the page's on the
     * site), for `<html lang="…" dir="{{ Cms::dir() }}">`. No queries, so
     * error pages and emails can use it too (Locales::dir()).
     *
     * @return 'ltr'|'rtl'
     */
    public static function dir(?string $locale = null): string
    {
        return Support\Locales::dir($locale);
    }

    /**
     * Classes for the <body>: the kind of page, its collection, entry or
     * term, template and language (see Page::classes()), plus `$extra`.
     *
     * @param  list<string>|string  $extra
     */
    public static function bodyClass(array|string $extra = []): string
    {
        $extra = is_string($extra) ? array_values(array_filter(preg_split('/\s+/', $extra) ?: [])) : $extra;
        $page = Page::current();

        return implode(' ', $page !== null ? $page->classes($extra) : Page::classesOutside($extra));
    }

    /**
     * The page shown in each language it's on, for a language switcher:
     * locale => URL (none on the app's own pages).
     *
     * @return array<string, string>
     */
    public static function localeUrls(): array
    {
        return Page::current()?->localeUrls() ?? [];
    }

    /**
     * Choose the view of the CMS's pages (entries, listings, term and
     * search pages): the hook gets the page with the view chosen so far
     * (`$page->view`) and returns another view's name, or null to keep it.
     * Hooks run in the order registered.
     *
     * @param  Closure(Page): ?string  $hook
     */
    public static function resolveTemplateUsing(Closure $hook): void
    {
        app(SiteHooks::class)->resolveTemplateUsing($hook);
    }

    /**
     * Add classes to the <body> of the CMS's pages (Cms::bodyClass(),
     * `@bodyClass`): the hook gets the page and returns a list of classes.
     *
     * @param  Closure(Page): list<string>  $hook
     */
    public static function bodyClassUsing(Closure $hook): void
    {
        app(SiteHooks::class)->bodyClassUsing($hook);
    }

    /**
     * Add links to the ⋮ menu of an entry's page in the panel, for a
     * plugin's own screen about that entry: the hook gets the entry in the
     * language being edited and who is looking, and returns the links they
     * may follow, each a `label` and an `href` (a path or an http(s)
     * address; anything else is left out). Hooks run in the order
     * registered, each time the page is opened.
     *
     *     Cms::entryLinksUsing(fn (EntryTranslation $entry, Authorizable $user): array =>
     *         $user->can('shop.products.view') ? [['label' => 'Sales', 'href' => '/admin/shop/sales?entry='.$entry->entry_id]] : []);
     *
     * @param  Closure(EntryTranslation, Authorizable): iterable<array{label: string, href: string}>  $hook
     */
    public static function entryLinksUsing(Closure $hook): void
    {
        app(EntryLinks::class)->add($hook);
    }

    /**
     * Add a card to the sidebar of the entry and term editors: a form of
     * the panel's fields whose values the plugin keeps, saved with the
     * card's own button (see EditorCard). Register it in a plugin's
     * register() or boot(); keys are unique.
     */
    public static function editorCard(EditorCard $card): void
    {
        app(EditorCards::class)->add($card);
    }

    /**
     * Hide entries from visitors who may not see them, wherever the site
     * lists entries: listing and term pages, Cms::entries() and
     * `<x-sunrice-cms::entries>`, search, menus, entries fields and term
     * counts, and (with `$everyone` true, for what every visitor gets) the
     * sitemap. `$hide` narrows the query; `$viewer` says who's looking as a
     * short key, the same for visitors who see the same entries (`guest`,
     * their roles), so cached lists are kept per kind of visitor. An
     * entry's own page is not hidden by it: gate that with
     * resolveTemplateUsing(). Previews show everything.
     *
     *     Cms::hideEntriesUsing(
     *         fn (Builder $query, bool $everyone) => $query->whereNotIn('entry_id', Restricted::hiddenFor($everyone ? null : Account::user())),
     *         fn (): string => Restricted::viewerKey(Account::user()),
     *     );
     *
     * @param  Closure(Builder<EntryTranslation>, bool): void  $hide
     * @param  Closure(): string  $viewer
     */
    public static function hideEntriesUsing(Closure $hide, Closure $viewer): void
    {
        app(EntryVisibility::class)->add($hide, $viewer);
    }

    /**
     * Adjust the SEO tags of the site's pages (<x-sunrice-cms::seo>, after
     * the page's own and the template's): the hook gets the tags (see
     * Seo::for(): title, page_title, own_title, description,
     * own_description, image, image_width, image_height, image_alt,
     * noindex, robots, canonical, alternates, type, meta …) and the page
     * shown (null on the app's own pages) and returns the keys it changes.
     * `meta` is a map of extra `<meta property>` tags printed after the
     * Open Graph ones (`['product:price:amount' => '120000']`; a list for
     * several of one property). `title` is printed as is: build it with
     * Cms::site()->title(). Hooks run in the order registered, each seeing
     * the one before's tags; the result is kept with the page in the page
     * cache.
     *
     *     Cms::seoUsing(fn (array $tags, ?Page $page): array =>
     *         $page?->entry?->entry->collection->handle === 'events' ? ['type' => 'event'] : []);
     *
     * @param  Closure(array<string, mixed>, ?Page): array<string, mixed>  $hook
     */
    public static function seoUsing(Closure $hook): void
    {
        app(SeoHooks::class)->tagsUsing($hook);
    }

    /**
     * Change the structured data (JSON-LD `@graph`) of the site's pages:
     * the hook gets the nodes (WebSite, the publisher, the page's node
     * with `@id` "{url}#webpage", its BreadcrumbList "{url}#breadcrumb",
     * a template's own), the page shown (null on the app's own pages)
     * and its SEO tags after Cms::seoUsing(), and returns the nodes to
     * print. Hooks run in the order registered.
     *
     * @param  Closure(list<array<string, mixed>>, ?Page, array<string, mixed>): list<array<string, mixed>>  $hook
     */
    public static function structuredDataUsing(Closure $hook): void
    {
        app(SeoHooks::class)->graphUsing($hook);
    }

    /**
     * Images for the sitemap's entry pages (`<image:image>`): the hook gets
     * the ids of up to 500 entries at a time (Entry ids, not translations)
     * and returns their image URLs by entry id. Every language's page of
     * an entry lists its images.
     *
     * @param  Closure(list<int>): array<int, iterable<string>>  $hook
     */
    public static function sitemapImagesUsing(Closure $hook): void
    {
        app(SeoHooks::class)->imagesUsing($hook);
    }

    /**
     * Leave entry pages out of the sitemap (and the page cache's preload)
     * that a plugin asks search engines not to index (a store's sold-out
     * products): the hook narrows the query of the live entry translations
     * listed (`$query->whereNotIn('entry_id', …)`). The sitemap is kept
     * until the content changes: clear it (SiteCache::SITEMAP) when what
     * the hook leaves out changes.
     *
     *     Cms::sitemapEntriesUsing(fn (Builder $query) => $query->whereNotIn('entry_id', SoldOut::entryIds()));
     *
     * @param  Closure(Builder<EntryTranslation>): mixed  $hook
     */
    public static function sitemapEntriesUsing(Closure $hook): void
    {
        app(SeoHooks::class)->entriesUsing($hook);
    }

    /**
     * Pages of a plugin's own for the sitemap (the app's routes the CMS
     * doesn't know): the hook returns their full URLs, each a string or
     * `['loc' => …, 'lastmod' => DateTimeInterface|string|null]`. Read
     * when the sitemap is built; clear the sitemap cache
     * (SiteCache::SITEMAP) when they change.
     *
     * @param  Closure(): iterable<string|array{loc: string, lastmod?: \DateTimeInterface|string|null}>  $hook
     */
    public static function sitemapUrlsUsing(Closure $hook): void
    {
        app(SeoHooks::class)->urlsUsing($hook);
    }

    /**
     * Claim the address of a taxonomy's pages for a page of a plugin's own
     * (a store's category page), so a term has one address: the hook gets
     * the taxonomy, the term's translation (null for the taxonomy's index
     * pages) and the language of the page linked to, and returns the URL
     * (or a path) it claims, or null to keep the CMS's. A claimed address
     * is what $term->url(), Term::url(), menus, breadcrumbs, canonicals,
     * hreflang links and the sitemap (once) give; the CMS's own term and
     * index pages of the taxonomy (/tags/x, /books/tags/x, /books/tags)
     * answer with a 301 to it, keeping the query string but `page` and
     * `draft`. Hooks run in the order registered and the first URL wins.
     * Inside a hook, Site::termUrl() and indexUrl() give the CMS's own
     * addresses (`followPage: false` for the shared term page), so a hook
     * can claim the taxonomy's shared page over the collections' copies:
     *
     *     Cms::taxonomyUrlUsing(fn (Taxonomy $taxonomy, ?TermTranslation $term, string $locale): ?string =>
     *         $taxonomy->handle !== 'product_categories' ? null
     *             : ($term === null ? route('shop') : app(Site::class)->termUrl($term, $locale, followPage: false)));
     *
     * Keep hooks cheap (no queries): they run for every term link.
     *
     * @param  Closure(Taxonomy, ?TermTranslation, string): ?string  $hook
     */
    public static function taxonomyUrlUsing(Closure $hook): void
    {
        app(TaxonomyUrls::class)->using($hook);
    }

    /** Settings → Site: name(), description, title(…), hidden() … */
    public static function site(): SiteSettings
    {
        return app(SiteSettings::class);
    }

    /**
     * Plain arrays of entries, terms or media, for a script on a page (a
     * map, a gallery, "load more") or a small JSON route of the app's: each
     * one's toData(), entries with the fields named in `$fields`. A list
     * (an Eloquent or Laravel collection, an array) gives a list; a
     * paginator (`->paginate()`, a listing page's `$entries`) gives
     * `['data' => [...], 'meta' => [current_page, last_page, per_page,
     * total, next_url, prev_url]]`. Anything else in it is left out.
     *
     *     <script type="application/json" id="pins">@json(Cms::toData(Cms::entries('places')->get(), ['location']))</script>
     *
     * @param  iterable<mixed>|LengthAwarePaginator<array-key, mixed>  $items
     * @param  list<string>  $fields
     * @return ($items is LengthAwarePaginator<array-key, mixed> ? array{data: list<EntryData|TermData|MediaData>, meta: array{current_page: int, last_page: int, per_page: int, total: int, next_url: string|null, prev_url: string|null}} : list<EntryData|TermData|MediaData>)
     */
    public static function toData(iterable|LengthAwarePaginator $items, array $fields = []): array
    {
        return $items instanceof LengthAwarePaginator ? ContentData::page($items, $fields) : ContentData::list($items, $fields);
    }
}
