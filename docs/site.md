# The site

The CMS serves entries as pages: each collection with a **URL** (`route`) shows its live entries there.

## URLs

Set a collection's URL under Structure → Collections: a path with `{slug}` once, like `/blog/{slug}`, or `/{slug}` for pages at the root (and [related entries' slugs](#related-entries-in-the-url) if you like). Collections without one have no pages of their own (their entries can still be shown by your templates).

`{handle}` in a URL is the collection's (or taxonomy's) handle, written in when the URL is saved: `/{handle}/{slug}` is stored as `/units/{slug}`, so the stored pattern is the address and a new handle later moves nothing. That goes for every URL of a collection or taxonomy, each language's own too: a collection's entry and listing page URLs, a taxonomy's shared term and index page URLs, and a taxonomy's term and index page URLs in a collection, where `{handle}` is the taxonomy's handle and `{listing}` the collection's listing page URL in that language (else `/{collection handle}`): `{listing}/{handle}/{slug}`, the placeholder, is stored as the default it stands for, `/books/tags/{slug}`. It's done by the models whatever saves them (the admin's forms, the AI tools' `save_record`, structure imports, `AttachTaxonomies`/`AttachCollections` and your code: `HasLanguageRoutes` and `CollectionTaxonomy` on saving, through `RoutePattern::withHandle()`), and only to a URL that changed; the forms and imports check URLs, unique ones and clashes too, with the handle written in (on an edit form, the handle the record has, not one typed in the same save). The forms' hints show it: on an edit form, `/units/{slug}`; on a create form, from the **Handle** as it's typed. `slug` and `handle` are reserved field handles (`Blueprint::RESERVED`), so `{slug}` and `{handle}` never name a field.

A URL that can't be used says why: `{slug}` missing or more than once (`/{slug}/{slug}`), a `{name}` twice, one that isn't an Entries field of the blueprint, one that links to several entries, or a fixed part with a character other than lowercase letters, digits, `-` and `_` (`RoutePatternRule`, `RoutePattern::problem()`).

- The main language has no prefix; others start with their code: `/blog/hello`, `/id/blog/halo`. The app's locale is set from the address as soon as the CMS's route takes over, so 404 pages, redirects and the search page are in that language too. The main language's own prefix (`/en/about`, from before the main language changed) redirects (301) to the plain address, query string kept, and so do `/about/` and `/index.php/about`: each page has one address. Your app's own routes aren't touched.
- The more specific pattern is tried first (more fixed characters): `/blog/{slug}` before `/{slug}`. The first pattern that matches decides: `/blog/about` looks for a blog entry "about", and is a 404 if there's none, even when a page "about" exists.
- Two collections can't have the same URL. Each language can have its own ([translated URLs](#translated-urls)).
- Only live entries have pages: published, past their date, not in the trash, of a collection not deleted. Anything else is a 404.
- The CMS's route is the app's **fallback**: your own routes (`routes/web.php`) always come first. That includes `/`: **remove Laravel's default welcome route** (`Route::get('/', function () { return view('welcome'); });`) from `routes/web.php`, or the homepage chosen in Settings → Site never shows. `php artisan sunrice:install` offers to remove it, and the dashboard's "Getting the site ready" says so while an app route answers `/`. Turn the site off with `sunrice-cms.site.enabled` (the admin and previews keep working); its middleware is `sunrice-cms.site.middleware` (`web`), with sessions started only when a page needs one ([Sessions](#sessions)).

`$translation->url()` gives an entry's address (null without a route). For a visitor reading another language, `app(Sunrice\Cms\Site\Site::class)->urlIn($translation, $locale)` gives the page to link to: the translation's own address when it's in that language, else, for a main-language translation of an entry not live there and with the [fallback](#untranslated-pages) on, its page at that language's address (`/id/blog/hello`), else its own. `app(Site::class)->termUrlIn($termTranslation, $locale)` does the same for term pages. Entries from `Cms::entries()`, linked entries and `$entry->shownIn($locale)` already link this way.

### Translated URLs

By default only the prefix tells languages apart: `/books/{slug}` and `/id/books/{slug}`, `/books` and `/id/books`; slugs are translated, the fixed parts aren't. Each language can have its own pattern instead, under its prefix: **Entry URL in …**, **Listing page URL in …** (Structure → Collections) and **Shared term page URL in …** and each collection's **term page URL in …** (Structure → Taxonomies), shown next to the main fields when the site has more than one language, with the main pattern as placeholder. `/buku/{slug}` and `/buku` for Indonesian give `/id/buku/halo` and `/id/buku`. Empty: the main pattern under the prefix, as before.

- They're checked like the main ones: a collection's entry URL may hold the same kind of `{field}` parameters (each an Entries field of its blueprint), a term page URL only `{slug}`, a listing URL fixed segments. No two collections (or two taxonomies) may have the same pattern in a language, counting a language's own pattern and the main pattern of those without one; that goes for the main field too.
- The site matches each language's own patterns, and only in that language: `/id/buku/halo` is the books collection in Indonesian, `/buku/hello` is nothing. Specificity is as for the main patterns, among the patterns of that language (most specific first, collections before taxonomies, listing pages before any `{slug}`).
- Every URL the CMS builds uses the language's pattern: `$translation->url()`, `Site::urlIn()` and `termUrlIn()`, `$collection->listingUrl($locale)`, pagination links, menus (listing links with their filters too), breadcrumbs and structured data, `Cms::localeUrls()`, canonical and `hreflang` links, the sitemap with its alternates, search results, the redirects made when a slug changes and the AI tools.
- **Old addresses keep working.** Once a language has its own pattern, its addresses at the main pattern (`/id/books/halo`, `/id/books`) redirect (301, query string kept) to the new ones (`/id/buku/halo`); when a language's pattern changes or is emptied, the patterns it had before redirect too (the last ten are kept in `previous_routes`, by the model whatever saves it). These are found from the slug, with no redirect rows to keep: `Site::movedAddress($path)` gives the new address. A page or a redirect you made at the address wins.
- The patterns are read with the collections and taxonomies once and kept in the [site cache](caching.md) (`routes` area), so matching costs no more queries; saving a collection or taxonomy clears it, and the page cache with it.

In code (`Sunrice\Cms\Models\Concerns\HasLanguageRoutes`, on `Collection` and `Taxonomy`):

```php
$books->setOwnRoute('id', '/buku/{slug}')->setOwnRoute('id', '/buku', 'listing_route')->save();
$books->routeIn('id');                   // '/buku/{slug}' (its own, else the main one; null without pages)
$books->routeIn('id', 'listing_route');  // '/buku'
$books->ownRoute('en');                  // null: the main language has the main patterns
$books->previousRoutes('id');            // patterns it had before, newest first
```

They're stored in `routes` (`{"id": {"route": "/buku/{slug}", "listing_route": "/buku"}}`); a pattern equal to the main one, or empty, isn't kept. [Switching the main language](collections.md#switching-the-main-language) swaps them, so no address changes but for the prefixes. [Structure export](structure.md) carries them.

### Untranslated pages

An entry that isn't live in a language other than the main one (no translation there, or one still a draft or scheduled) shows its main language's content at that language's address, with the main language's slug: `/id/blog/hello`. The same goes for term pages without a translation and for the homepage (`/id`). On such a page:

- the app's locale and `$locale` are the address's language, so the layout's own words are in it; templates get `$fallback = true` (and `Cms::page()->fallback`), to say "Not translated yet" if you like (the starter templates show nothing);
- the content is in another language than the page: `$contentLocale` (and `Cms::page()->contentLocale()`) is its language, and `Cms::page()->langAttribute()` prints ` lang="en"` on such pages (nothing on others) for the element around it, so screen readers read it in the right language, and `Cms::page()->dirAttribute()` prints ` dir="ltr"` when that language is written in the other direction than the page's (English content on an Arabic page; see [Right-to-left languages](#right-to-left-languages)): `<article{{ cms_page()?->langAttribute() }}{{ cms_page()?->dirAttribute() }}>`. The CMS's plain pages and the starter templates do this;
- `<x-sunrice-cms::seo />` gives the main language's page as the canonical URL and no `hreflang` links, and the main page's `hreflang` links leave the language out; the sitemap lists only the main page;
- menus, entry and term links (`$translation->url()` of a linked entry or a listed one, `$term->url()`), `Cms::localeUrls()` and the language switcher (`<x-sunrice-cms::language-switcher>`, [Components](#components)) link it in that language, so visitors stay in it (the switcher marks the link `data-fallback`);
- listing pages, term pages, site search, `Cms::entries()` and the components (`<x-sunrice-cms::entries>`, `<x-sunrice-cms::entry-filter>`, the counts of `<x-sunrice-cms::terms>`) include it, in the main language: one row per entry, its translation where that's live, else the main language's, whose `url()` is its page at that language's address. `Cms::entries(...)->fallback(false)` keeps a query to what's translated.

A translation's own slug works once it's live, and the main language's slug then redirects (301) to it in that language (`/id/about` → `/id/tentang-kami`, `Site::translatedAddress()`); terms likewise. Turn this off in **Settings → Site → Show untranslated pages in the main language** (`SiteSettings::$fallback`, on by default; shown once the site has more than one language): untranslated pages are then 404s in other languages, lists and search show only what's translated, and menus and links go to the main language's page. Saving it clears the site's caches and kept pages. `sunrice-cms.site.fallback` (`SUNRICE_FALLBACK`), when set to `true` or `false`, forces it whatever the setting says, and the toggle shows disabled ("Set by SUNRICE_FALLBACK in the app's config."); `null`, the default, follows the setting (a `config/sunrice-cms.php` published on 0.1.0 has `env('SUNRICE_FALLBACK', true)`, which forces it on: make it `env('SUNRICE_FALLBACK')`). `Site::fallback()` says which applies (`Site::fallbackForced()`: the config's value, or null).

### Native Chinese, Japanese and Korean slugs

Set `sunrice-cms.native_cjk_slugs` to `true` to use Chinese, Japanese and Korean characters in new entry and term slugs. Type the characters in the editor, or leave Slug empty to let the CMS use the title. The slug can mix these characters with lowercase ASCII letters, digits and single dashes. Title-generated slugs use up to 190 Unicode characters before any collision suffix. Slugs are normalized to NFC before validation and checked within their existing collection or taxonomy and language. Leave percent escapes out of the editor.

Public links and sitemap locations percent-encode the native path segments. Collection patterns, locale prefixes and fixed addresses keep their existing rules. Changing a published entry slug keeps the usual redirects. Existing slugs keep their addresses, even if the option is later turned off.

## Related entries in the URL

A collection's URL may also hold the slug of an entry its entries link to: put the handle of a single-value **Entries** field of its blueprint in braces, `/projects/{project}/{slug}`, with the collection's handle too if you like: `/{project}/{handle}/{slug}` is stored as `/{project}/units/{slug}` and serves `/tower/units/unit-1`. The URL is checked when the collection is saved (each `{field}` must be an Entries field without *Several entries*; `{slug}` and `{handle}` are never fields).

A blueprint made before `handle` was reserved may have an Entries field named `handle`: it loads and saves as before (`Blueprint::reservedFor()` lets a blueprint or fieldset keep the reserved handles it already had, `Blueprint::RESERVED_SINCE`), and in its collection's entry URL `{handle}` stays that field, as before, stored patterns and new ones alike. Rename the field (Structure → Blueprints, rename) to use `{handle}` for the collection's handle there.

- URLs are filled from the linked entry's slug in the same language (else its main language's slug); an entry that links to nothing live gets `-` there: `/projects/-/unit-1`.
- A path matches only with the linked entry's current slug: `/projects/bridge/unit-1` is a 404 when unit 1 belongs to Tower.
- When the linked entry's slug changes, or an entry links to another one, publishing adds redirects from the old URLs (`Site::moved()`), as for a slug of its own.
- Listing pages, the sitemap, menus, links and structured data all use the filled URLs. The slugs are read once per request for every entry a field may link to (and kept in the [site cache](caching.md)), not once per entry.

## Templates

Pages render with Blade views in `resources/views/cms/`, chosen by where the file is:

```
resources/views/cms/
├── layout.blade.php                 your layout (the starter templates' one; any name works)
├── search.blade.php                 the search page
├── collections/
│   ├── index.blade.php              any listing page
│   ├── show.blade.php               any entry
│   └── pages/                       a folder per collection handle
│       ├── index.blade.php          that collection's listing page
│       ├── show.blade.php           any entry of that collection
│       ├── about.blade.php          only the entry whose main-language slug is "about"
│       └── tags/                    a folder per taxonomy it groups: its term and index pages there
│           ├── index.blade.php      its index page (/pages/tags)
│           ├── show.blade.php       a term's page in that collection
│           └── php.blade.php        only the term whose main-language slug is "php", in that collection
└── taxonomies/
    ├── index.blade.php              any taxonomy index page
    ├── show.blade.php               any term page
    └── tags/
        ├── index.blade.php          the shared index page (/tags)
        ├── show.blade.php           the shared term pages (and collections' ones without their own)
        └── php.blade.php            only the term "php"
```

View names use dots (`cms/collections/pages/about.blade.php` is `cms.collections.pages.about`); handles keep their underscores (`cms.collections.case_studies.show`). A page renders with the first view that exists. An entry's or term's own template always comes first; a collection's or taxonomy's is a default that more specific files come before (see [defaults and overrides](#defaults-and-overrides) below):

| Page | Views tried, in order |
| --- | --- |
| Entry | the entry's own **template** (its Page settings) → `cms.collections.{collection}.{slug}` → the collection's **Entry template** (`template`) → `cms.collections.{collection}.show` → `cms.collections.show` → the built-in one |
| Listing page | the collection's **Listing page template** (`listing_template`) → `cms.collections.{collection}.index` → `cms.collections.index` → the built-in one |
| Term page | the term's own **template** → `cms.taxonomies.{taxonomy}.{slug}` → the taxonomy's **Term page template** (`template`) → `cms.taxonomies.{taxonomy}.show` → `cms.taxonomies.show` → the built-in one |
| A collection's term page | the term's own **template** → `cms.collections.{collection}.{taxonomy}.{slug}` → `cms.collections.{collection}.{taxonomy}.show` → then as a term page: `cms.taxonomies.{taxonomy}.{slug}` → the taxonomy's `template` → `cms.taxonomies.{taxonomy}.show` → `cms.taxonomies.show` → the built-in one |
| Taxonomy index page | the taxonomy's **Index page template** (`index_template`) → `cms.taxonomies.{taxonomy}.index` → `cms.taxonomies.index` → the built-in one |
| A collection's index page | `index_template` → `cms.collections.{collection}.{taxonomy}.index` → `cms.taxonomies.{taxonomy}.index` → `cms.taxonomies.index` → the built-in one |
| Search page | `cms.search` → the built-in one |

- **`{slug}` is the main language's slug** of the entry or term (its live one, else its draft's), so one file serves the page in every language, and renaming a translation's slug never changes its template. Changing the main-language slug does: rename the file too.
- **`index` and `show` are reserved**: an entry or term with that slug never picks a slug file (it gets `show.blade.php` like the others). Only slugs that can name a file are tried (lowercase letters, digits, `-` and `_`).
- **A page's own template comes first; a collection's or taxonomy's is a default.** An entry's or term's own **Template** wins over every file. A collection's **Entry template** and a taxonomy's **Term page template** come after the files named for one entry or term (`{slug}`) and, on a collection's term page, after that collection's files; a **Listing page template** and an **Index page template** come before every file. Every template picked in the admin, an entry's or a term's own and a collection's or taxonomy's, is a view name from the app's `resources/views` under one of `sunrice-cms.site.template_prefixes` (`['cms.', 'pages.']` by default: `pages.landing` is `pages/landing.blade.php`; add the folders editors may use, or `null` for any folder), and never one under `layouts`, `partials`, `components`, `blocks`, `errors`, `vendor`, `emails`, `mail` or `auth` (at any depth, prefixes or not: `cms.partials.card` and `cms.blocks.hero` are refused), the site's layout (`cms.layout`, any view named `layout`), the views the CMS renders for pages of its own (`cms.search`, `cms.search-suggestions`, `cms.comment-unsubscribe`: any view named `search`, `search-suggestions` or `comment-unsubscribe`), a file or folder whose name starts with `_`, or a package's view (`pkg::…`), so a layout or mail (`layouts.app`, `emails.invoice`) can't be made a public page (`SaveEntrySettings::allowed()`, `NOT_PAGES`, `NOT_PAGE_NAMES`). A stored one that isn't allowed is ignored. The editors' **Template** is a choice of the views that exist (those in `cms/` first, then the other views; loaded when it opens), or any view name typed in: **Use “…”** comes first, so Enter takes it, and "No such file yet" says when it has no file. Only the collection's editors (`cms.entries.update`) pick an entry's: authors with `cms.entries.update-own` change the other page settings and keep the template as it is. A collection's and a taxonomy's templates (**Entry template**, **Listing page template**, **Term page template**, **Index page template**) are set under Structure (`cms.collections.update`, `cms.taxonomies.update`; the same choice of views, **Automatic** first and **Other view…** for any name typed in) or by a structure import, both of which check them. The **Listing page template** and **Index page template** are also on the pages they're for, with the same **Template** choice as an entry's: the listing page editor (Entries → ⋮ → Listing page) and the index page editor (Terms → ⋮ → Index page; one setting for all of the taxonomy's index pages), saved with the page by those with the same permissions.
- The built-in views are `sunrice-cms::entry`, `::listing`, `::term`, `::taxonomy-index` and `::search`; a [hook](#hooks) can still choose another view for any page.
- Each view is looked for once per page (the editor's **How is it chosen?** lists the same views and marks the one in use).

### Defaults and overrides

A collection's **Entry template** and a taxonomy's **Term page template** are the default for all its pages; an entry's or a term's own **Template** (its Page settings) overrides it for that page, in every language. Between the two, files named for something narrower win over the default, so a developer can give one page, or one collection's pages, a design of their own without changing the setting. For the term `featured` of `tags`, with the taxonomy's **Term page template** set to `cms.topic`:

| | `/tags/featured` (shared) | `/books/tags/featured` (Books') |
| --- | --- | --- |
| 1 | the term's own **Template** | the term's own **Template** |
| 2 | | `cms/collections/books/tags/featured.blade.php` |
| 3 | | `cms/collections/books/tags/show.blade.php` |
| 4 | `cms/taxonomies/tags/featured.blade.php` | `cms/taxonomies/tags/featured.blade.php` |
| 5 | `cms/topic.blade.php` (the **Term page template**) | `cms/topic.blade.php` (the **Term page template**) |
| 6 | `cms/taxonomies/tags/show.blade.php` | `cms/taxonomies/tags/show.blade.php` |
| 7 | `cms/taxonomies/show.blade.php` | `cms/taxonomies/show.blade.php` |
| 8 | the built-in one | the built-in one |

So a `cms/collections/books/tags/show.blade.php` gives Books' term pages their own design even with a **Term page template** set: that's deliberate, a collection's term pages being more specific than the taxonomy's. Without such files (they're only made by a developer), the **Term page template** is used for every term page but those with a template of their own. Entries work the same way: the entry's own, then `cms/collections/{collection}/{slug}.blade.php`, then the **Entry template**. The editor's **How is it chosen?** (under **Template** in an entry's or term's Page settings) lists the files tried for that page, in this order, and marks the one in use; on the collection's and taxonomy's forms, **Which file?** lists them.


### What templates get

Every page's view gets `$page`, the page shown (`Sunrice\Cms\Site\Page`, the same as `Cms::page()`: `type`, `view`, `entry`, `term`, `collection`, `taxonomy`, `pageNumber`, …), `$title` and `$locale` (the app's locale is set to it too). Blade hands a view's variables on to its layout and to the partials it includes, but a loop's variable (`@foreach ($entries as $entry)`) takes over the name: layouts and partials read the page from `cms_page()` (or `Cms::page()`), which the [layout helpers](#layout-helpers), components and error pages (`cms_page()` is null there) can always reach.

Rich text is cleaned when it's saved, so print it as is: `{!! $values['body'] !!}`. Print everything else escaped: `{{ $values['intro'] }}`.

Images in rich text may carry the editor's width and alignment presets as classes, never inline styles, so style them in your site's CSS (the starter templates' `site.css` does):

| Class | Meant as |
| --- | --- |
| `sunrice-img` | on every image with a preset |
| `sunrice-img-w-25`, `-w-50`, `-w-75`, `-w-100` | that share of the text's width (`height: auto`, at most 100%) |
| `sunrice-img-left`, `sunrice-img-right` | floated at the start or the end of the line, the text wrapping around it: on the left or right of a left-to-right page, swapped on a [right-to-left](#right-to-left-languages) one (the class names stay); on narrow screens a full-width block |
| `sunrice-img-center` | centred on its own line |
| `sunrice-img-full` | the text's full width |
| your image styles | the classes of config `sunrice-admin.rich_text.image_classes` (editors turn them on under **Style**, several at once) |

```html
<img src="/storage/media/saw.jpg" alt="A saw" class="sunrice-img sunrice-img-w-50 sunrice-img-left" data-media-id="7">
```

An image with a caption is a `<figure>` holding it and its `<figcaption>`: the presets go on the figure (so the caption floats and sizes with the picture) and the image styles stay on the `<img>`. Without a caption an image is a plain `<img>`, as above.

```html
<figure class="sunrice-img sunrice-img-w-50 sunrice-img-left"><img src="/storage/media/saw.jpg" alt="A saw" class="rounded" data-media-id="7"><figcaption>An old saw</figcaption></figure>
```

So the preset rules apply to `.sunrice-img` whatever the element; the starter templates' `site.css` adds these for figures (a floated figure doesn't clear the floats before it, as an image doesn't):

```css
figure.sunrice-img > img { display: block; max-width: 100%; height: auto; margin-inline: auto; }
figure:is([class*="sunrice-img-w-"], .sunrice-img-full) > img { width: 100%; }
figure.sunrice-img-center:not([class*="sunrice-img-w-"]) { width: fit-content; }
.prose figure:is(.sunrice-img-left, .sunrice-img-right) { clear: none; }
.prose figcaption { margin-top: 0.5rem; font-size: 0.875rem; color: var(--muted); }
```

Image styles are your own classes, listed with a label for the editor in the panel's config (see [Rich text](../../admin/docs/resources.md#rich-text)), written after the presets':

```php
// config/sunrice-admin.php
'rich_text' => ['image_classes' => ['rounded' => 'Rounded', 'shadow' => 'Shadow']],
```

```css
.prose img.rounded { border-radius: 1rem; }
.prose img.shadow { box-shadow: 0 0.5rem 1.5rem rgb(0 0 0 / 0.15); }
```

Only these classes are kept on images and a captioned image's `<figure>` when rich text is saved (any other class or `style` is dropped, on every element; a style taken out of the config is dropped the next time its text is saved), and images without a preset or style keep no class, so they show as before. Clear the floats after the text (`.prose::after { content: ""; display: block; clear: both; }`).

Images from the media library (those with `data-media-id`) are made responsive when templates get the HTML, never in what is stored: `$values`, `$entry->values()`, `Cms::toData()`, blocks, repeaters, groups, globals, terms, listing and index pages and previews all print the same. Each gets

- `srcset`: the file's sizes that keep its proportions and the original (`Media::srcset()`), so the browser downloads the size it needs;
- `sizes`: how wide it shows, from its width and alignment presets (a captioned image's are on its `<figure>`) and the text's width (`sunrice-cms.rich_text.content_width`, `46rem` as in the starter templates): `sunrice-img-w-50` is `(min-width: 46rem) 23rem, 50vw`, a floated one (`sunrice-img-left`, `-right`) takes the full width under `40em` as the starter CSS makes it (`(min-width: 46rem) 23rem, (min-width: 40em) 50vw, 100vw`; without a width preset it counts as 50%), and an image without a preset the text's full width (`(min-width: 46rem) 46rem, 100vw`). Set `sunrice-cms.rich_text.sizes` to use one `sizes` for every image instead;
- `width` and `height` from the file when it has neither (one stored alone is kept, and the other added in proportion), so the page doesn't jump as images load. Style images with `height: auto` (the starter CSS does);
- `loading="lazy"` and `decoding="async"`.

```html
<img src="/storage/media/saw.jpg?v=1" alt="A saw" class="sunrice-img sunrice-img-w-50 sunrice-img-left" data-media-id="7"
     srcset="/storage/media/saw-medium.jpg?v=1 800w, /storage/media/saw-large.jpg?v=1 1600w, /storage/media/saw.jpg?v=1 2400w"
     sizes="(min-width: 46rem) 23rem, (min-width: 40em) 50vw, 100vw" width="2400" height="1600" loading="lazy" decoding="async" />
```

`src` is the file's own URL as it is now, the original: the editor stores the URL the file had when it was inserted (`APP_URL`'s domain, the disk's URL, the file's `?v=`), so a site moved to another domain, a disk moved to a CDN or a file replaced in the library still shows its images, with no content to change. Every other attribute, `class` included, is kept as it is: browsers pick from `srcset`, and `src` stays the full picture for feeds and crawlers that don't. A `srcset` is only added when the file has sizes to choose from (run `php artisan sunrice:media-sizes` for files uploaded before their sizes were configured). Files that can't have sizes (SVGs, other files) and images with a `srcset` or `loading` of their own get their file's `src` and nothing else; images of files that are missing or in the trash and images from other sites (no `data-media-id`) are printed as stored, and rich text without library images comes back byte for byte. The files are loaded with everything else the page's entries point at, so a listing of many entries with images costs no extra query. Turn it off with `sunrice-cms.rich_text.responsive_images` (see [configuration](configuration.md#rich-text)).

#### Entry pages get

| | |
| --- | --- |
| `$page` | the page shown (`Cms::page()`) |
| `$entry` | the `EntryTranslation` (`$entry->title`, `->slug`, `->published_at`, `->url()`, `->entry->collection`; its terms, every attached taxonomy's: `$entry->terms`, one's: `$entry->termsOf('topics')`, in a preview those not published yet; see [taxonomies](taxonomies.md#giving-entries-terms)) |
| `$collection` | the `Collection` |
| `$title` | the title (the draft's in a preview) |
| `$values` | the fields as templates get them (see [fields](fields.md#field-types)), by handle; a field never filled in may be missing, so read it with `$values['intro'] ?? null` |
| `$richText` | the handles of its rich text fields, the only HTML a template may print as is |
| `$code` | its [code fields](fields.md#code-fields), handle => language (`html`, `css`, `javascript`, `json` or `plain`), to show with `<x-sunrice-cms::code-block>` |
| `$locale` | the language; the app's locale is set to it too |
| `$preview` | whether this is a preview of the draft (from the editor, or `?draft`) |
| `$draft` | whether this is the newer draft seen with `?draft` by someone signed in ([drafts on the site](#drafts-on-the-site)) |
| `$fallback` | whether this is the main language's content in another language ([untranslated pages](#untranslated-pages)) |
| `$contentLocale` | the language the entry's content is in: the main language's on an untranslated page, else `$locale` |

#### Listing pages get

| | |
| --- | --- |
| `$page` | the page shown (`Cms::page()`) |
| `$collection` | the `Collection` (`->listingUrl($locale)`) |
| `$entries` | a paginator of `EntryTranslation`s (`{{ $entries->links() }}`; an `Illuminate\Contracts\Pagination\LengthAwarePaginator`), queried only when the template first uses it, so a template that lists entries its own way (an [entry filter](#filtering-entries), `Cms::entries()`) costs nothing for it; a page past the last is a 404 |
| `$values`, `$richText`, `$code` | the listing page's fields, as for entries: only those of the collection's listing blueprint, and empty without one, so read them with `$values['intro'] ?? null` |
| `$title` | the collection's title in the page's language (`titleIn()`) |
| `$locale` | the language |
| `$url` | the page's URL |

#### Term pages get

| | |
| --- | --- |
| `$page` | the page shown (`Cms::page()`) |
| `$term` | the `TermTranslation` (`->title`, `->slug`, `->url()`, `->term`) |
| `$taxonomy` | the `Taxonomy` |
| `$collection` | the `Collection` whose term page it is; null on the shared one |
| `$entries` | a paginator of the live entries with the term (and, in a hierarchical taxonomy, with the terms under it), of that collection only on a collection's page, newest first, 10 a page; queried only when the template first uses it, a page past the last is a 404 |
| `$values`, `$richText`, `$code` | the term's fields, as for entries |
| `$title` | the term's title |
| `$locale` | the language |
| `$fallback` | whether this is the main language's term in another language ([untranslated pages](#untranslated-pages)) |
| `$contentLocale` | the language the term's content is in |

#### Taxonomy index pages get

| | |
| --- | --- |
| `$page` | the page shown (`Cms::page()`) |
| `$taxonomy` | the `Taxonomy` (`->indexUrl($locale, $collection)`) |
| `$collection` | the `Collection` whose index page it is; null on the shared one |
| `$terms` | the terms out of the trash, in their order (a collection's: those with its live entries), as `Term` models with their translations and `entries_count` (live entries in the page's language; a collection's only), loaded at once: `$term->title($locale)`, `$term->url($locale)` (in a collection with term pages, its page there) |
| `$values`, `$richText`, `$code` | the index page's fields, as for listing pages: only those of the index blueprint, and empty without one |
| `$title` | the taxonomy's title in the page's language (`titleIn()`) |
| `$locale` | the language |
| `$url` | the page's URL |

#### The search page gets

| | |
| --- | --- |
| `$page` | the page shown (`Cms::page()`) |
| `$query` | what was searched for (`?q=`), trimmed; empty before a search |
| `$results` | a paginator of the `EntryTranslation`s found (in `$collection` when one is shown) |
| `$collection` | the handle of the collection shown (`?collection=blog`, one of those searched), or null for all |
| `$title` | the page's title ("Search", or "Results for “…”") |
| `$locale` | the language |

### Starter templates

A working set of templates to start from, and edit freely:

```bash
php artisan vendor:publish --tag=sunrice-cms-templates
```

It copies them into `resources/views/cms/`, where the rules above pick them up (copy one into a collection's or taxonomy's folder, `cms/collections/blog/show.blade.php`, to change it for that one only), the error pages into `resources/views/errors/`, and a small stylesheet to `public/cms/site.css`:

| File | Used for | Shows how to |
| --- | --- | --- |
| `cms/layout.blade.php` | every page (`@extends('cms.layout')`, `@section('content')`, `@push('head')`) | `lang` and `dir` on `<html>` ([Right-to-left languages](#right-to-left-languages)), `<x-sunrice-cms::seo>`, site code, the `main` and `footer` menus, the language switcher (`<x-sunrice-cms::language-switcher>`), a footer (the `footer` global's `text`), `@bodyClass`, a skip link |
| `cms/collections/show.blade.php` | any entry | the title, date, terms and fields (with `lang` marking the content's language on [untranslated pages](#untranslated-pages)); comments |
| `cms/collections/index.blade.php` | listing pages | the listing's fields, cards, pagination |
| `cms/taxonomies/show.blade.php` | term pages, shared and collections' | the term's fields and its entries |
| `cms/taxonomies/index.blade.php` | taxonomy index pages, shared and collections' | the page's fields and the terms with their counts |
| `cms/search.blade.php` | the search page | the search box, results |
| `cms/comment-unsubscribe.blade.php` | a reply email's "stop these emails" link | the confirm button, then the done message, in the layout ([Comments](comments.md)) |
| `cms/partials/fields.blade.php` | the pages above | text, rich text, code (`<x-sunrice-cms::code-block>`), images, galleries, links and flexible blocks, by kind |
| `cms/partials/blocks.blade.php`, `block.blade.php` | flexible blocks | `cms/blocks/{fieldset}.blade.php` per kind of block when you make one (it gets `$block`), else the block's fields |
| `cms/partials/card.blade.php` | lists of entries | title, date, and an `image` and `excerpt` field when there are |
| `cms/partials/pagination.blade.php` | lists of entries | previous and next links |
| `cms/partials/menu.blade.php` | the layout | a menu with its sub-menus, `aria-current` on the page shown |
| `errors/404.blade.php`, `errors/500.blade.php` | error pages | the 404 in the layout with a search box; the 500 on its own (whatever failed would fail again in the layout) |
| `public/cms/site.css` | all of the above | plain CSS with light and dark colours, in logical properties so it mirrors on right-to-left pages; replace it with your own build and change the `<link>` in the layout |

Every template works on a fresh install: missing menus, globals and fields render nothing. Layouts and partials read the page from `cms_page()`, not from `$entry` or `$term`: Blade hands a page's variables to its layout, so after a listing's `@foreach` those would be its last card. Words are wrapped in `__()`, so a `lang/{locale}.json` translates them.

### Templates from the blueprints

To start a collection's or taxonomy's own design from its fields rather than from the generic starter templates, let the CMS write its templates:

```bash
php artisan sunrice:make-templates
```

For each collection, then each taxonomy, it offers the pages the record has (only those: a collection without a listing page URL gets no listing template), each with its URL and file, those whose file doesn't exist yet ticked; trashed collections and taxonomies are left out. Then it shows the files it will write (`write`, `skip (exists)`, `overwrite`), asks, and writes them under `resources/views/cms/`, in the files the site picks (`TemplateLookup`, [above](#templates)):

| Page | File |
| --- | --- |
| A collection's entries | `cms/collections/{collection}/show.blade.php` |
| Its listing page | `cms/collections/{collection}/index.blade.php` |
| A taxonomy's term pages in it | `cms/collections/{collection}/{taxonomy}/show.blade.php` |
| A taxonomy's index page in it | `cms/collections/{collection}/{taxonomy}/index.blade.php` |
| A taxonomy's shared term pages | `cms/taxonomies/{taxonomy}/show.blade.php` |
| Its shared index page | `cms/taxonomies/{taxonomy}/index.blade.php` |

Each one `@extends('cms.layout')` and fills `content`, as the starter templates do, with a comment saying what it's for and which blueprints it came from: edit it freely.

- **Entry pages**: the title, the date (dated collections), the entry's terms of each taxonomy with their links, then every field of the blueprint, printed for its type, each in an `@if` so an empty one prints nothing: text escaped (a textarea's line breaks kept), rich text as is (it's cleaned when saved), code with `<x-sunrice-cms::code-block>`, numbers with their prefix and suffix, dates formatted, selects' option labels, toggles as Yes or No, links, images with `altIn()`, `srcset()`, width, height and caption (other files as links), galleries, entries and terms fields as links, groups' fields, repeaters' rows and flexible blocks. A custom field type prints as the built-in type it's built on. A collection with several blueprints gets each one's fields in an `@switch` on the entry's (`$entry->entry->blueprintHandle()`; the collection's own is the `@default`).
- **Flexible blocks** follow the starter templates' convention: each block renders with `cms/blocks/{fieldset}.blade.php` (it gets `$block`), which the command writes from the fieldset's fields, for the blocks inside blocks too; a kind of block without a view prints nothing (`@includeIf`).
- **Listing pages** print the listing blueprint's fields, then `$entries` as cards (title and link, date, the first media field's image and an `excerpt`, `summary`, `intro`, `description` or `lead` text, else the first textarea, when the blueprints have them) with previous and next links. **Term pages** print the term's fields and its entries the same way; **index pages** the index blueprint's fields and `$terms` with their links and `entries_count`, as a tree in a hierarchical taxonomy (`cms/partials/term-tree.blade.php`).
- **Shared files** (blocks' views, the term tree partial, and the starter layout with its menu partial when the site has no `cms.layout` yet) are written only when missing, never overwritten: other pages use them.

```blade
{{--
    Books: Entry page (/books/{slug})
    Written by php artisan sunrice:make-templates from the blueprint "Book" (book).
    Edit it freely: the command never overwrites it (unless --force). Fields print only when filled in.
--}}
@extends('cms.layout')

@section('content')
    <article class="entry"{{ cms_page()?->langAttribute() }}>
        <header class="entry-header">
            <h1>{{ $title }}</h1>
            …
        </header>

        @if (filled($values['subtitle'] ?? null))
            <p class="field field-subtitle">{{ $values['subtitle'] }}</p>
        @endif
        @if (filled($values['body'] ?? null))
            <div class="prose field field-body">{!! $values['body'] !!}</div>
        @endif
        @if (($media = $values['cover'] ?? null) instanceof \Sunrice\Admin\Media\Media)
            <figure class="field field-cover">…<img src="{{ $media->url('large') }}" … alt="{{ $media->altIn() ?? '' }}" loading="lazy">…</figure>
        @endif
        …
    </article>
@endsection
```

Files that exist are skipped unless `--force`, which overwrites the pages' own files (never the shared ones). For scripts and AI agents, `--all` takes every page without asking or confirming, and `--collection=books --taxonomy=genres` (each repeatable) keeps to those records, with all their pages when it isn't asking; without a terminal (`--no-interaction`) one of them is needed, or it stops and writes nothing. It ends with what it wrote and skipped.

## Right-to-left languages

Arabic, Hebrew, Persian, Urdu and other languages written right to left get `dir="rtl"` on their pages, so the browser lays the page out from the right: text starts on the right, a flex row's first item is on the right, and logical CSS properties (`margin-inline-start`, `padding-inline-end`, `text-align: start`, `float: inline-start`) take the other side. Which languages these are is config `sunrice-cms.rtl_locales` ([configuration](configuration.md#languages)), matched by a code's primary subtag, so `ar` counts for `ar_EG` and `ar-SA` too.

```blade
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}" dir="{{ cms_dir() }}">
```

- `cms_dir($locale = null)` (`Cms::dir()`, `Locales::dir()`): `'rtl'` or `'ltr'` for a language, the app's locale (the page's) when null. It reads the config only, no settings or queries, so the layout, error pages and emails can use it.
- `Cms::page()->dir()`: the page's language's; `contentDir()`: its content's, which differs on an [untranslated page](#untranslated-pages) in a language of the other direction (the English post at `/ar/blog/hello`).
- `Cms::page()->dirAttribute()`: ` dir="ltr"` (or `rtl`) on such a page, else nothing; print it beside `langAttribute()` on the element around the content, so English text on an Arabic page reads left to right: `<article{{ cms_page()?->langAttribute() }}{{ cms_page()?->dirAttribute() }}>`.
- The language switcher gives a link to a language of the other direction its own `dir` ([Components](#components)).

The CMS's plain pages, the starter templates and the Blog starter do all of this, and their CSS is written with logical properties, so their header, menus, quotes, comment replies and image presets mirror on an Arabic page with nothing more to do. For your own CSS:

- Use logical properties instead of `left` and `right`: `margin-inline-start` for `margin-left`, `padding-inline-end` for `padding-right`, `inset-inline-start` for `left`, `border-inline-start` for `border-left`, `text-align: start` and `end`, `float: inline-start` and `inline-end`. Flex and grid already follow the direction.
- What has no logical form (`object-position`, a background's position, a `translateX()`, an icon that points somewhere: an arrow, a chevron, "next") gets a rule for right-to-left pages: `[dir="rtl"] .next-icon { transform: scaleX(-1); }`. Text arrows typed into words ("Next →") don't flip: use an icon, or translate the arrow with the words (`site.php`).
- Tailwind has the same as utilities: `ms-4`, `pe-2`, `start-0`, `text-start`, `float-start`, and `rtl:` for the rest.

**Image presets.** Rich text images' `sunrice-img-left` and `sunrice-img-right` mean the start and end of the line: the starter CSS floats them `inline-start` and `inline-end`, so on a right-to-left page "left" is on the right, where its text starts, and editors place an image the same way in every language. The classes keep their names (content saved before is unchanged):

```css
.sunrice-img-left { float: inline-start; margin-block: 0.35rem 1.5rem; margin-inline: 0 1.5rem; }
.sunrice-img-right { float: inline-end; margin-block: 0.35rem 1.5rem; margin-inline: 1.5rem 0; }
```

`float: inline-start` needs a browser from 2023 on (Chrome and Edge 118, Safari 15, Firefox 55); on an older one the image doesn't float. A site that must keep those floating can write `float: left` and add `[dir="rtl"] .sunrice-img-left { float: right; }` (and the reverse) instead.

In the panel, text inputs, text areas and the rich text editor take their direction from what's typed (`dir="auto"`), so Arabic typed into a field starts on the right, whatever the panel's own language.

## SEO

Each entry's **Search and sharing** card holds an SEO title, a description, a share image, *Hide from search engines* and, for a page that copies one elsewhere, a canonical address, per language, with the draft and its revisions (stored under the reserved `seo` key). Put the tags in your layout's `<head>`:

```blade
<head>
    <x-sunrice-cms::seo />
</head>
```

On the CMS's pages it reads the page shown (entry, term or listing page; or name it: `:entry="$entry" :preview="$preview"`, `:term="$term"`), and on your app's own pages it gives the site's tags with `title="Contact"`. It prints the `<title>` (the SEO title, else the page's, then the site name: "About | Acme"; past the first page of a listing or term page with the page number, "Blog (page 2) | Acme", `sunrice-cms::site.page_title`), the description, `robots` noindex (`noindex` for a page that asks not to be indexed and for the search page, so its links are still followed; `noindex, nofollow` in previews and on a hidden site), the canonical URL (none on error pages: an `errors::*` view, such as your `errors/404.blade.php`, is also `noindex`, with no `hreflang` links and only the site's own structured data, even when a listing page past its last page raises the 404), `hreflang` links to the page's other languages with `x-default` (the main language), Open Graph tags (`og:type` *article* for dated collections, else *website*; `og:site_name`, `og:locale` and `og:locale:alternate` for each other language, as `language_TERRITORY` (`id_ID`, `en_US`, `pt_BR`: `Seo::ogLocale()`); `article:published_time` and `article:modified_time` for dated entries) and an X (Twitter) card (`twitter:card`, `twitter:site`, `twitter:title`, `twitter:description`, `twitter:image`). Attributes: `title` (instead of the page's), `default-title` (when the page has no SEO title of its own), `description`, `noindex`, `author` (an article's author in the structured data, below) and `:collection` for a listing page; see [the components](#components). `Sunrice\Cms\Support\Seo::for($entry)` (and `forTerm()`, `forListing()`, `forTaxonomyIndex($taxonomy, $collection, $locale)`, `forPage()`) gives the same as an array if you'd rather write the tags yourself.

**SEO from fields**: **Settings → SEO** (`/admin/settings/seo`, routes `sunrice.admin.settings.seo.edit` and `.update`, `cms.settings.site`, in the Settings menu after Site: `Panel::settingsPage('seo', …, after: 'site')`; the old `/admin/cms/seo` redirects there (301); a collection's and taxonomy's rows for those who may edit them, `cms.collections.update`, `cms.taxonomies.update`) names, for each collection and taxonomy, the fields that fill in what an entry's or term page's SEO card leaves empty: a text field for the title, a text or textarea field for the description (plain text, at most 300 characters) and a media field whose first selected item is the share image when it is a usable image (`seo_title_field`, `seo_description_field`, `seo_image_field`). When it cannot supply a share image, the site default applies. A listing page has a **Search and sharing** card of its own on its page in the admin (stored per language with the listing page's fields, under `seo`), read by `Seo::forListing()`; its title falls back to the collection's. So does each taxonomy index page (`Seo::forTaxonomyIndex()`, its title falling back to the taxonomy's).

**Settings → Site** (`cms.settings.site`) holds the homepage, the site name (else `app.name`), a description, and the [site icon and logo](#site-icon-and-logo); **Settings → SEO** the rest of what pages don't set: hiding the whole site from search engines, a share image, whether titles get the site name and its separator, the site's X account (`twitter:site`) and [structured data](#structured-data), all stored in `SiteSettings` (`app(SiteSettings::class)->structuredData`, `->publisher` … as before). In code, `Actions\Seo\SaveSeoSettings` (`@api`) saves that page: `site`, `structured` (the structured data fields of `SiteSettings::structuredDataForm()`, optional, checked as the page checks them) and `mappings`. The media library lists the share image as used by "Settings: SEO", and the icon and logo by "Settings: Site". The homepage's title is the site name. `Cms::site()` gives these settings to templates (`->name()`, `->title('About')`).

A collection listing's saved canonical override applies to page one by default. Set `sunrice-cms.seo.canonical_override_all_pages` to `true` if a site needs its saved listing override on every page of that listing.

Open Graph and X use the page title without the appended site name. To keep the site name in share titles when title branding is enabled, set `sunrice-cms.seo.brand_share_titles` to `true`. A title supplied by a `Cms::seoUsing()` hook still applies to the browser title and share cards.

*Hide the whole site from search engines* (or `SUNRICE_NOINDEX=true`, config `sunrice-cms.seo.noindex`, for a staging copy) marks every page noindex, also in an `X-Robots-Tag` header, and empties the sitemap. So it isn't left on by mistake at launch, the dashboard warns site managers while the setting is on, and about `SUNRICE_NOINDEX` in production (`cms.seo.noindex`, see [the dashboard](collections.md#the-dashboard)); the SEO settings page says so beside the switch.

Past the first page of a listing, term or search page, the canonical and `hreflang` URLs (and `Cms::localeUrls()`) carry the page number (`/blog?page=2`), so each page is its own, not a copy of the first.

`/sitemap.xml` lists every live entry of a collection with a URL (with `lastmod` and its other languages), term pages (with their other languages), listing pages and taxonomy index pages (each in every language, with their other languages), but those hidden from search engines: each page in each language whose SEO card says so (an entry's, a term's, a listing page's or an index page's), and every page while the whole site is hidden. It's built in chunks and kept in the cache until the content changes. Term pages omit `lastmod` because publishing or removing one of their listed entries changes the page independently of the term translation. A CMS page with a saved canonical pointing to another address is omitted as a sitemap location. A saved canonical on the main translation also takes precedence when the page serves as a language fallback. Its addresses are on `APP_URL`, never on the `Host` header a request named (with no `APP_URL`, on the request's host). Search engines read at most 50,000 addresses from one file, so past that `/sitemap.xml` becomes an index of `/sitemap-1.xml`, `/sitemap-2.xml`, … (route `sunrice.cms.sitemap.part`); `/sitemap-1.xml` always works.

### Structured data

The seo component also prints structured data (schema.org, as JSON-LD), so search engines know what pages are and can show richer results:

- every page: the **WebSite** (one per language: its `@id` is the language's home), with its search box (a SearchAction, when the search page is on), and who publishes it (Settings → SEO → Structured data, which can also turn it all off): an **Organization**, or the more specific type chosen as **Organization type** (a searchable list of common ones, `SiteSettings::ORGANIZATION_TYPES`: `LocalBusiness`, `RealEstateAgent` …; **Other…** takes any schema.org type written as one word), with the site's logo (Settings → Site), or a **Person**; with its **Name** (else the site name), phone, address (as text) and profiles elsewhere (`sameAs`, https addresses, edited as a list and kept one per line; `SiteSettings::profiles()`);
- entries: an **Article** (dated collections) or a **WebPage**, or the collection's **Structured data type** (Structure → Collections: Article, Blog post, News article, Web page, About page, Contact page, Real estate listing; or a thing the page is about: Person, on a **ProfilePage**, Place, on a **WebPage**, Product, on an **ItemPage**, as the page's `mainEntity` with its name, URL, description and share image, `@id` the page's URL with `#main`, so a template's node with that `@id` adds to it: `:schema="[['@id' => $entry->url().'#main', 'offers' => [...]]]"`). Articles get a headline, publish and change dates, the share image, author and publisher (the author is who publishes the site, unless the template names one: `author="Ayu Lestari"` for a Person, or a node of its own, `:author="['@type' => 'Person', 'name' => $agent->title, 'url' => $agent->url()]"`);
- **BreadcrumbList**: Home (`sunrice-cms::site.home`), the collection's listing page (its title in the page's language), parent entries (as visitors in that language see them), the page;
- listing, term and taxonomy index pages: a **CollectionPage** (a collection's index page under its listing page in the breadcrumbs); the search page: a **SearchResultsPage**.

A template adds nodes of its own (an event, a product, FAQs) with `:schema`:

```blade
<x-sunrice-cms::seo :schema="[[
    '@type' => 'Event',
    'name' => $entry->title,
    'startDate' => $values['starts_at'],
    'location' => ['@type' => 'Place', 'name' => $values['venue']],
]]" />
```

What's printed can't end the script (`<`, `>`, `&` and quotes are escaped). `Sunrice\Cms\Support\StructuredData::graph($page, $extra, $author, $tags)` gives the nodes as an array. Turn it off in Settings → SEO (`SiteSettings::$structuredData`).

### SEO from plugins

The share image's size and alt text are printed with it (`og:image:width`, `og:image:height`, `og:image:alt`, `twitter:image:alt`) when the media file has them. A plugin that knows more about its pages than the CMS (a shop's products and categories) adjusts the tags and the structured data from its service provider's `boot()`, so every layout that prints `<x-sunrice-cms::seo />` gets them:

```php
use Sunrice\Cms\Content as Cms;
use Sunrice\Cms\Site\Page;

// The tags (see Seo::for()), after the page's own and the template's attributes: return the keys to change.
Cms::seoUsing(function (array $tags, ?Page $page): array {
    if ($page?->entry?->entry->collection->handle !== 'products') {
        return [];
    }

    return [
        'type' => 'product',                                     // og:type
        'description' => $tags['own_description'] ? $tags['description'] : 'Made in Jepara …',
        'meta' => ['product:price:amount' => '1250000', 'product:price:currency' => 'IDR'],
    ];
});

// The JSON-LD @graph (WebSite, publisher, "{url}#webpage", "{url}#breadcrumb", the template's nodes), with the tags.
Cms::structuredDataUsing(fn (array $graph, ?Page $page, array $tags): array => [...$graph, ['@type' => 'Product', '@id' => $tags['canonical'].'#product', 'name' => '…']]);

// Images of entry pages in the sitemap (<image:image>), for up to 500 entries at a time, by entry id.
Cms::sitemapImagesUsing(fn (array $entryIds): array => [12 => ['https://…/chair.jpg']]);

// Entry pages left out of the sitemap (pages your plugin marks noindex), narrowing its query.
Cms::sitemapEntriesUsing(fn (Builder $query) => $query->whereNotIn('entry_id', SoldOut::entryIds()));

// Pages of your app's own routes in the sitemap.
Cms::sitemapUrlsUsing(fn (): array => [route('shop.brands'), ['loc' => route('shop.sale'), 'lastmod' => now()]]);
```

Besides the keys `Seo::for()` returns, the tags have `own_description` (false: the description is the site's, Settings → Site, for want of the page's own), `image_width`, `image_height`, `image_alt` and `meta`, extra `<meta property>` tags printed after the Open Graph ones (a list for several of one property). `title` is printed as it is: build it with `Cms::site()->title(…)`. Hooks run in the order registered, each getting the tags the one before returned; the page cache keeps what they printed. The sitemap reads its hooks when it's built and keeps the result until the content changes: when what a hook leaves out or adds changes (a product sells out), clear it with `app(SiteCache::class)->changed('…', SiteCache::SITEMAP)`.

### Site icon and logo

**Settings → Site → Icon and logo** holds two images from the media library, stored as media ids in `SiteSettings` (`icon`, `logo`):

- **Site icon**: square, at least 512 × 512 pixels; browser tabs, bookmarks and phones' home screens. When it's saved (and when a [structure import](structure.md) or a starter sets it), the CMS makes it once into 16 and 32 pixel PNGs, a 180 pixel `apple-touch-icon` on an opaque background (white where the image is transparent) and 192 and 512 pixel PNGs, with `intervention/image` (GD, or Imagick when installed), on the image's disk (the public disk) under `sunrice-site/icon-{id}-{version}-{random}/`. A new icon (or a new version of the same image) gets a new folder, so new URLs that browsers fetch again, and the old folder's files are deleted. An SVG or ICO is used as it is, with no sizes made. A non-square image is fitted in the square, with transparent space.
- **Logo**: square or wide; the site's one logo, for templates, emails and search engines (the structured data's Organization logo; it used to be chosen on Settings → SEO, and is the same setting). When it's saved, the CMS makes a PNG for emails, which don't show SVGs: 96 pixels tall (twice the 48 it's shown at), at most 480 wide, its proportions kept, under `sunrice-site/logo-…/logo-email.png`. An SVG logo gets one only where Imagick reads SVGs; else emails show the site's name. A logo chosen before 0.5 gets its PNG when the first email needs it.

Where the files are is kept in a settings row of its own (`site-images`), so pages print the links without looking at the disk; structure files carry the two images (`{"media": "media://<disk>/<path>"}`) but never the files made from them, which an import makes again.

[`<x-sunrice-cms::seo>`](#seo) prints the icon's tags first, after the `<title>`, only when there's an icon (with none, nothing: browsers ask for the app's `public/favicon.ico`, which keeps working):

```html
<link rel="icon" type="image/png" sizes="32x32" href="…/icon-32.png">
<link rel="icon" type="image/png" sizes="16x16" href="…/icon-16.png">
<link rel="apple-touch-icon" sizes="180x180" href="…/apple-touch-icon.png">
```

(an SVG icon: `<link rel="icon" type="image/svg+xml" sizes="any" href="…">`). No web app manifest is made. For templates, through `Cms::site()` (`SiteSettings`, `@api`):

| Method | Gives |
| --- | --- |
| `iconUrl(int $size = 512)` | The icon as a square PNG: 16, 32, 180, 192 or 512 pixels; null without an icon, for an SVG or ICO icon or another size. |
| `iconLinks()` | The tags above, as `['rel' => …, 'type' => …, 'sizes' => …, 'href' => …]` (null for what a tag leaves out). |
| `logoImage()` | The logo, a media file (`url()`, `srcset()`, `width`, `height`), or null. Runs one query. |
| `emailLogo()` | The logo's PNG for emails: `['url' => …, 'width' => …, 'height' => …]` (absolute URL, pixel size), or null. |

Show the logo named by the site's name, and the name without one, as the starter layout does:

```blade
<a class="site-name" href="{{ url('/') }}">
    @if ($logo = Cms::site()->logoImage())
        <img class="site-logo" src="{{ $logo->url() }}" alt="{{ Cms::site()->name() }}"@if ($logo->width && $logo->height) width="{{ $logo->width }}" height="{{ $logo->height }}"@endif>
    @else
        {{ Cms::site()->name() }}
    @endif
</a>
```

**Emails**: the CMS gives the panel's emails ([the logo at the top of emails](../../admin/docs/mail.md#the-logo-at-the-top-of-emails)) the site's name and the logo's PNG, in place of Settings → Branding's, so login codes, password resets, invitations and test emails show the site's brand; so do the CMS's own (form submissions, comments, reviews), which put `<x-sunrice-admin::mail-brand />` at their top. Without a logo (or with an SVG one and no Imagick) they show the site's name.

## Site code

**Settings → Site code** (`cms.settings.code`) takes HTML for every page, as is: analytics, chat widgets, verification tags. Your layout says where:

```blade
<head>
    …
    <x-sunrice-cms::code place="head" />
</head>
<body>
    <x-sunrice-cms::code place="body-start" />
    …
    <x-sunrice-cms::code place="body-end" />
</body>
```

Each box is a code editor with HTML highlighting, under a warning at the top of the page: code there runs in every visitor's browser, so a wrong or malicious script can break the site, steal what visitors type or take over admin sessions. Give the permission only to people you trust with the whole site. Each change is a `site code changed` security event and emails the [security alerts](../../admin/docs/security.md#email-alerts).

With the site's [Content-Security-Policy](#content-security-policy) on, the `<script>` and `<style>` tags printed here get the request's nonce, so inline snippets run; inline event handlers (`onclick=""`) don't, and what a snippet loads from elsewhere needs its origin in `site.csp.sources`.

A site that doesn't need it can switch it off with `SUNRICE_SITE_CODE=false` (`sunrice-cms.site.custom_code`, see [configuration](configuration.md#the-site)): the page and its menu item are gone (its address is a 404), `<x-sunrice-cms::code>` prints nothing (so layouts can keep it), and agents can't read or change it. Structure files never carry site code, on or off. What was saved is kept, not deleted: switching it back on prints it again. Kept pages follow the switch either way (the [page cache](caching.md) keeps pages with and without site code apart).

## Layout helpers

```blade
<body class="{{ Cms::bodyClass('dark') }}">
<x-sunrice-cms::language-switcher />
```

- `Cms::bodyClass($extra)`: what the page is, for CSS and scripts. Entries: `page-entry collection-{handle} entry-{id} entry-{slug}`, with `home`, `has-parent parent-{id}` and `is-preview` when they apply; listing pages: `page-listing collection-{handle}`; term pages: `page-term taxonomy-{handle} term-{id} term-{slug}`, with `collection-{handle}` on a collection's; taxonomy index pages: `page-taxonomy taxonomy-{handle}`, with `collection-{handle}` on a collection's; pages past the first: `paged paged-{n}`; always `template-{view} lang-{locale}`, and `logged-in` for people signed in to the panel. On your app's own pages: `lang-{locale}` and your extras.
- `Cms::localeUrls()`: the page shown in each language it's live in (and, with the [main-language fallback](#untranslated-pages), the others), in the order of `sunrice-cms.locales`, for a language switcher of your own (none on your app's own pages); a listing's or term page's keep its query string (filters, sort, page; with the [page cache](caching.md) on, only the parameters kept pages are told apart by, so `?utm_source=…` never ends up in kept links). `<x-sunrice-cms::language-switcher />` is a ready-made one ([Components](#components)).
- `Cms::page()`: the page shown (`Sunrice\Cms\Site\Page`: `type`, `locale`, `view`, `entry`, `collection`, `term`, `preview`, `home`, `pageNumber`, `fallback`; `contentLocale()`, `langAttribute()`, `dir()`, `contentDir()`, `dirAttribute()` and `localeLinks()`, `localeUrls()` with whether each is the main language's page standing in), or null.
- `Cms::dir($locale = null)`: `'rtl'` or `'ltr'`, the direction a language (the page's when null) is written in, for `<html dir>` ([Right-to-left languages](#right-to-left-languages)).

`@bodyClass` prints the whole attribute: `<body @bodyClass>` or `<body @bodyClass('dark')>` gives `<body class="page-entry … dark">`.

The same as functions, for templates that prefer them (each defined only if the app hasn't defined it first): `cms_entries(...$collections)`, `cms_menu($handle, $locale = null)`, `cms_global($handle, $locale = null)`, `cms_locale_urls()`, `cms_body_class($extra = [])`, `cms_page()` and `cms_dir($locale = null)`. `cms_nonce()` gives the request's nonce for inline `<script>` and `<style>` under the site's [Content-Security-Policy](#content-security-policy) (`''` while it's off).

### Hooks

In a service provider's `boot()`, change what every page of the CMS does (entries, listing, term, taxonomy index and search pages):

```php
use Sunrice\Cms\Content as Cms;
use Sunrice\Cms\Site\Page;

// The view: return another one's name, or null to keep $page->view (what the rules above chose, or an earlier hook).
Cms::resolveTemplateUsing(fn (Page $page): ?string => $page->entry?->entry->parent_id !== null ? 'cms.child-page' : null);

// More body classes (Cms::bodyClass(), @bodyClass), after the CMS's own.
Cms::bodyClassUsing(fn (Page $page): array => $page->collection?->dated ? ['has-date'] : []);
```

Hooks run in the order they were registered, on every request; keep them cheap. How long the page cache keeps a page has its own hook, [`PageCache::lifetimeUsing()`](caching.md). Every hook and event, in one place: [Events and hooks](events.md).

### Entries some visitors may not see

A plugin that keeps some entries for some visitors (members only) hides them from the visitors who may not see them, wherever the site lists entries, with `Cms::hideEntriesUsing()`, in its `boot()`:

```php
use Illuminate\Database\Eloquent\Builder;

Cms::hideEntriesUsing(
    // Narrow the query of entry translations to what this visitor may see; with $everyone, to what every visitor may.
    fn (Builder $query, bool $everyone) => $query->whereNotIn('entry_id', Members::hiddenEntryIds($everyone ? null : Members::user())),
    // Who's looking, as a short key: the same for visitors who see the same entries.
    fn (): string => Members::user() === null ? 'guest' : 'roles:'.implode(',', Members::roles()),
);
```

- **Where it applies:** listing pages and term pages (`$entries`), `Cms::entries()` and `<x-sunrice-cms::entries>`, search, menus (a link to a hidden entry is left out, with the links under it), entries fields and links resolved for a template (a hidden entry is as if it weren't published), and term counts.
- **The sitemap** asks with `$everyone` true: no one is signed in for search engines, whoever builds it.
- **Caches:** what's cached (remembered queries, search results, menus) is kept per viewer key. The page cache keeps pages for visitors who aren't signed in; skip it for your signed-in visitors with `PageCache::skipWhen()` ([Caching](caching.md)).
- **An entry's own page** still resolves at its address. Decide what it shows with `Cms::resolveTemplateUsing()` (above): a sign-in prompt, a message, a redirect.
- **Previews** show everything.

## Redirects

When a published entry's address changes (a new slug), publishing it adds a permanent redirect from the old address, so links and search results keep working. Chains are flattened: every old address points straight at the newest. The query string comes along (`/old?utm_source=mail` → `/new?utm_source=mail`). Structure → Redirects (`cms.redirects.*`) lists them and takes your own, from a path on the site to a path or a web address, of the type permanent (301) or temporary (302). On a multilingual site, **In every language** (`every_language`, off by default) makes one apply from the same path in each language too, to its target in that language: `/listings` → `/properties` also sends `/id/listings` to `/id/properties` (a web address as target stays as it is); `Site::redirect($path)` finds it and `Redirect::targetFor($path)` gives the address.

**A live page always wins over a redirect from its address**: redirects are looked up only when nothing else answers it. Before them come the app's own routes (they're matched before the CMS's fallback route), an address without a language's prefix when the main language has one too (`/contact` goes to `/en/contact` first), the search page, listing pages, taxonomies' index pages, live entries' and terms' pages, and the homepage at `/` and at its own address (which goes to `/`). A draft, an unpublished or a trashed entry doesn't count. As a redirect that never applies looks broken, Structure → Redirects says so: once saved, the edit form warns under **From** which page has the address (in each language for one **In every language**: `"Contact" (Pages) is live at /contact, and a live page wins over a redirect: …`, with a link to the entry's or term's editor for those who may edit it; or `Your app's own route /contact answers this address first.`), and the list's **Warning** column marks it **Shadowed by a live page** (or **Shadowed by an app route**, **Needs a language prefix**). The list works out its whole page at once: the app's routes are matched in memory, and the site's pages take one query per kind of page however many redirects are shown. Wildcards aren't checked: one takes only the addresses under its path, where every live page keeps its own. In code, `Site::served($path)` (`@internal`) says what answers a path before any redirect, the same lookup `SiteController` serves pages with, and `Site::servedAll($paths)` does it for many at once.

**Wildcards**: a From ending in `/*` takes every path under it (not the path itself), and a `*` in To is the rest of the path: `/blog/*` → `/journal/*` sends `/blog/2024/hello` to `/journal/2024/hello`, while `/old-shop/*` → `/products` sends all of them to one page (a web address works too: `https://shop.example/*`). The query string comes along as for any redirect, and so do the type and **In every language** (the language's prefix is taken off before matching: `/blog/*` in every language takes `/id/blog/2024/halo` to `/id/journal/2024/halo`). A redirect from the exact path wins (and one in every language from the same path), then the wildcard with the longest path (`/blog/2024/*` before `/blog/*`; one for this language's paths before one for every language). Exact paths are looked up by their index; wildcards are read once into the [site cache](caching.md) (`routes` area, cleared when a redirect changes) and tested by prefix, so no request scans the table. The rest of the path never leads to another host (`/old//evil.example` → `/evil.example`), and always goes after a `/`, so it can't become a scheme or a host name. Checked in the admin and on import (`Sunrice\Cms\Site\RedirectRule`): one `*`, only as From's last segment (`/blog/*`; `/a*` and `/a/*/b` are refused); a `*` in To only with a wildcard From, once, and after a `/` (`*` alone and `https://shop.example*` are refused); and no To that its From takes again (`/blog/*` → `/blog/archive/*`, or `/old` → `/old`). `$redirect->isWildcard()`, `Redirect::wildcard($from)` and `$redirect->captured($path)` (what the `*` stood for) are there for code. Structure → Redirects marks them **Everything under it** in its **Match** column.

## Listing pages

A collection with a **listing page URL** (`listing_route`, like `/blog`) gets a page listing its live entries, `per_page` at a time (`?page=2`), newest first for dated collections, in Manual order for ordered ones, else by title; other languages under their prefix (`/id/blog`), or at their own URL (`/id/artikel`, [translated URLs](#translated-urls)). Its own fields come from the collection's listing blueprint and are edited from the entries list (**Listing page**, `cms.entries.update`; `SaveListing` in code), per language. It renders with the collection's **Listing page template**, else `cms.collections.{handle}.index`, `cms.collections.index` or the CMS's plain one ([templates](#templates)), with [what listing pages get](#listing-pages-get).

Listing URLs are fixed, so they're matched before any `{slug}` pattern; they're in the sitemap. An entry or term at a fixed address (a listing page's, a taxonomy's index page's, shared or in a collection) could never be reached, so neither side may take the other's, in each language with its own patterns and URLs (`/id/buku` against Indonesian addresses only):

- An entry's or term's slug whose page would be at one is refused on the slug field, naming what has the address ("With this slug its URL would be /books, which Books has in English already."): on creating, saving the draft and publishing (`CreateEntry`, `SaveDraft`, `PublishEntry`, `SaveTerm`, so the AI tools and imports too). A term is checked on its shared page and its pages in each collection. A slug made from the title steps around it (`books-2`), as around a slug that's taken. An entry of a collection without entry pages has no address and never clashes; the homepage is checked at its own address too (it's back there once another page is the homepage); a pattern with related entries' slugs in it (`/projects/{project}/{slug}`) counts whatever they are.
- A listing page URL, a shared index page URL or a taxonomy's index page in a collection (switched on, changed or attached) at an entry's or term's address is refused, naming it (`"About" in Pages has this URL in English already.`): its live slug or its draft's, in the trash too, as it gets its address back when restored.
- A new pattern for a collection's entry pages, a taxonomy's shared term pages or its term pages in a collection (changed, switched on or attached), the main one or a language's own, that would put an existing entry or term at a fixed address is refused on the pattern's field, naming both (`With this URL pattern, "Our books" in Pages would be at /books, which the Books listing page has in English already.`); drafts and the trash count too. In the admin forms, the AI tools' `save_record` and structure imports (`RouteConflicts::landing()`).

A clash made before these checks stays as it was and doesn't stop other changes: an entry's or term's slug is checked only when it changes (a draft's new slug when it's published), a listing or shared index page's URL and an entry or shared term page pattern only when it changes in that language.

## Taxonomy index pages

A taxonomy can have an index page listing its terms: a shared one (**Shared index page**, `index_route`, like `/tags`) and one in each collection it groups (`/books/tags`, only the terms its entries have), each with its own URL per language; see [index pages](taxonomies.md#index-pages). Their URLs are fixed like listing pages' (matched before any `{slug}` pattern, old ones redirecting), and their own fields come from the taxonomy's **Index page blueprint**, edited per page and language from the terms list (`SaveIndexPage` in code). One renders with the taxonomy's **Index page template**, else (in a collection) `cms.collections.{collection}.{taxonomy}.index`, then `cms.taxonomies.{taxonomy}.index`, `cms.taxonomies.index` or the CMS's plain one ([templates](#templates)), with [what taxonomy index pages get](#taxonomy-index-pages-get).

## The homepage

Pick the entry shown at `/` in **Settings → Site** (`cms.settings.site`; a searchable list of live pages), or, with `cms.homepage` (*Choose the homepage*, in the editor role), with **Make this the homepage** in a live page's editor, which asks first (`SetHomepage`, `POST cms/entries/{entry}/homepage`). The button is offered on pages at the root of the site (collections whose route starts with the slug, `/{slug}`) and in the collection the homepage already comes from (`SetHomepage::offers($collection)`), not on posts or products under a prefix (`/blog/{slug}`); Settings → Site can still choose any live entry with a URL. In other languages, `/{locale}` shows its translation there. The entry's own address redirects (301) to `/`, and `$translation->url()` gives `/`. Your app's own `/` route, if it has one, wins.

## Querying entries

In any view, `Cms::entries()` finds live entries in the current language (`Sunrice\Cms\Content`, aliased as `Cms` unless your app uses that name):

```blade
@foreach (Cms::entries('blog')->latest()->limit(3)->get() as $post)
    <a href="{{ $post->url() }}">{{ $post->title }}</a>
@endforeach

{{ Cms::entries('blog')->whereTerm($news)->paginate(10)->links() }}
{{ Cms::global('contact')['phone'] ?? '' }}
```

`entries(...$collections)` (none: every collection), then `when($value, $callback)` and `unless()` (Laravel's, to add a condition only when a value is given), `locale()`, `fallback()`, `preview()`, `whereTerm()`, `whereFieldTerm()`, `whereSlug()`, `childrenOf($entry)` (`null`: top-level entries), `where()`, `whereContains()`, `whereEntry()`, `except()`, `search()`, `latest()`, `oldest()`, `alphabetical()`, `ordered()` (Manual order), `orderBy()`, `limit()`, `remember()`, and `get()`, `first()`, `count()`, `paginate($perPage, $pageName = 'page')` or `toBase()`.

```php
Cms::entries('events')->where('featured', true)->where('date', '>=', today())->orderBy('date')->get();
Cms::entries('shop')->where('price', '<', 100)->where('color', 'in', ['red', 'blue'])->orderBy('price', 'desc')->get();
Cms::entries('blog')->where('city', '!=', 'Jakarta')->except($entry)->limit(3)->get();   // "more like this"
Cms::entries('blog')->whereEntry('related', $entry)->get();                             // pointing at $entry
Cms::entries('blog')->whereTerm('topics', 'news', includeChildren: true)->latest()->paginate(10);
Cms::entries('blog')->search($request->query('q', ''))->paginate(10);
```

- `locale($locale)`: another language than the current one; entries not live in it come in the main language with the [main-language fallback](#untranslated-pages) on, unless `fallback(false)`. `preview()`: every entry not in the trash, by its draft title, slug and fields (`values()` give the draft's too), as the site's preview does; never cached.
- `where($field, [$operator,] $value)`: a field, or `title`, `slug`, `published_at`, `parent_id`; operators `=`, `!=`, `<`, `>`, `<=`, `>=`, and `in`, `not in` with a list; `null` for "no value" (`where('subtitle', null)`, `where('subtitle', '!=', null)`). Number and date fields compare as such (`9 < 100`, a `Carbon` or `2026-01-01` for dates); the others as text.
- `whereTerm($term, ...)`: entries with a term (or any of several): `Term` models or ids (`whereTerm($news, $tips)`, `whereTerm([$news, $tips])`), or a taxonomy handle and a slug or list of slugs (`whereTerm('topics', 'news')`, `whereTerm('topics', ['news', 'tips'])`); `includeChildren: true` takes the terms under them too. Looks at the entries' own live terms (the editor's Taxonomies card), not at terms fields.
- `whereFieldTerm($field, $terms, includeChildren: false)`: entries whose terms field holds a term, with slugs looked up in that field's taxonomy (a terms field's values aren't the entry's terms: `whereTerm()` doesn't read them).
- `whereEntry($field, $entries)`: entries whose entries field links to an entry (or any of a list).
- `whereContains($field, $values)`: entries whose list field (a select with several choices) holds any of the values.
- `search($text)`: entries whose title or field text holds the words, as the site's search matches them; title matches first, then in the query's order.
- `orderBy($field, 'asc'|'desc')`: a column or a field; numbers and dates sort as such. Entries without a value come last either way, on every database. A number or date field holding text that isn't one (kept from when the field was text) counts as having no value, in `where()` too.
- `except(...$entries)`: leave these out.
- `remember()`: keep the matched ids in the site's cache (`SiteCache`, when it's on) until the content changes, so the query runs once; the entries themselves are always read fresh.
- `toBase()`: the Eloquent query (`Builder<EntryTranslation>`, a new one each time) for what the methods here don't do.

Field filters read the main language's published values (shared fields, like entries and terms, live there).

A result's entries share one `HydrationContext`: the first `values()` loads whatever all their fields point at (media, entries, terms), one query per kind, so `$post->values()` in a loop costs no queries of its own; the entries an entries field gives share it too (see [Using fields in code](fields.md#using-fields-in-code)). The `$entries` of listing and term pages and the search page's `$results` are hydrated the same way.

### Components

The CMS's Blade components, each described below:

| Component | For |
| --- | --- |
| [`<x-sunrice-cms::entries>`](#x-sunrice-cmsentries) | A list of entries (latest posts, related ones), the markup yours. |
| [`<x-sunrice-cms::terms>`](#x-sunrice-cmsterms) | A taxonomy's terms (categories with counts, a tree). |
| [`<x-sunrice-cms::seo>`](#x-sunrice-cmsseo) | The `<head>`'s title, description, canonical and `hreflang` links, social cards, structured data and the site icon. |
| [`<x-sunrice-cms::search-box>`](search.md#components) | A search box with live results as one types. |
| [`<x-sunrice-cms::search-results>`](search.md#components) | A search's results: count, filter by collection, excerpts, Did you mean, page links. |
| [`<x-sunrice-cms::search>`](#x-sunrice-cmssearch) | The search form and results, the markup yours. |
| [`<x-sunrice-cms::entry-filter>`](#x-sunrice-cmsentry-filter) | Filters and sorting for a list of entries. |
| [`<x-sunrice-cms::form>`](#x-sunrice-cmsform) | A form built in Content → Forms. |
| [`<x-sunrice-cms::comments>`](#x-sunrice-cmscomments) | An entry's comments and the comment form. |
| [`<x-sunrice-cms::code>`](#x-sunrice-cmscode) | Settings → Site code (analytics, a chat widget) in its place. |
| [`<x-sunrice-cms::code-block>`](#x-sunrice-cmscode-block) | A code field's value shown as code. |
| [`<x-sunrice-cms::link>`](#x-sunrice-cmslink) | A Link field's value as an `<a>`, in the page's language. |
| [`<x-sunrice-cms::language-switcher>`](#x-sunrice-cmslanguage-switcher) | Links to the page shown in its other languages. |
| [`<x-sunrice-cms::whatsapp>`](#x-sunrice-cmswhatsapp) | A WhatsApp chat button (floating, inline or a link) with a message about the page. |

Menus have no component, as their markup is always the site's own: loop over `Cms::menu('main')` (see [Menus](menus.md#in-templates); the starter templates' `cms/partials/menu.blade.php` is one with sub-menus). Nor do globals: `Cms::global('footer')` gives a global set's values, as fields come ([Globals](globals.md)).

For a part of a template without PHP, `<x-sunrice-cms::entries>` and `<x-sunrice-cms::terms>` run the query and leave the markup to you, as `$component->entries` and `$component->terms`.

```blade
<x-sunrice-cms::entries collection="blog" :limit="3" :term="$news" :except="$entry" order="-date">
    @foreach ($component->entries as $post)
        <a href="{{ $post->url() }}">{{ $post->title }}</a>
    @endforeach
</x-sunrice-cms::entries>

<x-sunrice-cms::terms taxonomy="categories" collection="blog" hide-empty tree>
    @foreach ($component->terms as $term)
        <a href="{{ $term->url() }}">{{ $term->title() }}</a> ({{ $term->entries_count }})
        {{-- $term->children: the terms under it --}}
    @endforeach
</x-sunrice-cms::terms>
```

A term's `title()`, `translation()` and `url()` are in the language of the page shown (`Locales::current()`, so "Berita" and `/id/topics/berita` on `/id/…`), falling back to the main language's when it has no translation there; give a language to have another (`$term->title('en')`).

#### `<x-sunrice-cms::entries>`

| Attribute | |
| --- | --- |
| `collection` | Handles, comma-separated (`"blog,news"`) or a list; none for every collection. |
| `limit` | At most this many. |
| `paginate` | Entries per page (1–100): `$component->entries` is then a paginator (`->links()`), keeping the rest of the query string. |
| `page-name` | The query string's page number for `paginate` (`page`): give two lists on one page their own. |
| `order` | `latest` (default), `oldest`, `alphabetical`, `ordered` (Manual order), or fields: `price`, `-price` for descending, several comma-separated (`-date,title`). |
| `term` | A `Term` or id, or a list: entries with any of them. |
| `terms` | Terms by slug, per taxonomy: `:terms="['topics' => ['news', 'tips']]"` or `terms="topics:news,tips"`. Each slug takes the terms under it too; each taxonomy narrows the list further. |
| `where` | `:where="['featured' => true]"`, or rows with an operator: `:where="[['price', '<', 100], ['city', 'in', ['Jakarta', 'Bandung']]]"` (operators as `where()`). |
| `parent` | An entry (or id): those directly under it; `top`: the top-level ones. |
| `except` | Entries to leave out (the one shown, in a "related" list). |
| `search` | Words to find, as `search()`. |
| `remember` | Keep the matched ids in the site's cache. |

#### `<x-sunrice-cms::terms>`

| Attribute | |
| --- | --- |
| `taxonomy` | Its handle (required). |
| `collection` | Count only that collection's entries in `entries_count`. |
| `hide-empty` | Leave out terms without live entries. With `tree`, a term with entries keeps its parents. |
| `include-children` | `entries_count` also counts the entries of the terms under each term (each entry once), as a filter by the term finds them. |
| `tree` | Only the top-level terms, each with `children` (to any depth). |
| `parent` | The terms directly under a term (its slug, in any language, or id); `top`: the top-level ones. |
| `order-by` | `manual` (the editors' order, default), `title`, `entries` (by `entries_count`), `created_at`; `-title` for the other way round. |
| `limit` | At most this many (of the top level, with `tree`). |
| `entry` | Only that entry's terms. |

Each term has `entries_count` (its live entries in the current language). `$component->isCurrent($term)` says whether it's the term page shown, for an `aria-current` link.

#### `<x-sunrice-cms::seo>`

See [SEO](#seo) (and the [site icon](#site-icon-and-logo)'s tags it prints): `entry` with `preview`, `term`, `collection` (a `Collection` or handle: its listing page), or none (the page shown); `title` (instead of the page's), `default-title` (when the page has no SEO title of its own), `description` (instead of the page's), `noindex` (keep this page out of search results), `author` (an article's author: a name or a schema.org node), `schema` (JSON-LD nodes of your own). Titles and descriptions given are taken as plain text.

#### `<x-sunrice-cms::search>`

See [Search](#search): `results`, `collection`, `per-page`, `name` (the query string's name, `q`) and `page-name` (`page`). In the slot: `$component->action`, `->name`, `->query`, `->results`.

#### `<x-sunrice-cms::entry-filter>`

See [Filtering entries](#filtering-entries): `collection`, `filters`, `sorts`, `per-page`, `page-name`, `sort-name`, `where`, `terms`.

#### `<x-sunrice-cms::form>`

See [Forms](forms.md#on-the-site): `handle`, `submit`, `replace`, other attributes on the `<form>`; empty, it prints the fields, with a slot the markup is yours (`$component->old()`, `->error()`, `->success()`, `->captcha()`).

#### `<x-sunrice-cms::comments>`

See [Comments](comments.md#on-the-site): `entry` (an `Entry` or `EntryTranslation`).

#### `<x-sunrice-cms::code>`

See [Site code](#site-code): `place` (`head`, `body-start`, `body-end`).

#### `<x-sunrice-cms::code-block>`

A [code field](fields.md#code-fields)'s value shown as code, escaped: `<x-sunrice-cms::code-block :value="$values['snippet']" language="html" />` prints `<pre><code class="language-html">…</code></pre>`, nothing when it's empty; other attributes go on the `<pre>`. Add Prism or highlight.js yourself for colours.

#### `<x-sunrice-cms::link>`

A [Link field](fields.md#printing-a-link)'s value as a link, at its address in the page's language: an entry, term or listing link follows its page (`/about` on English pages, `/id/tentang` on Indonesian ones), an address stays as typed.

```blade
<x-sunrice-cms::link :link="$values['cta']" class="button" />
{{-- <a href="https://example.com/id/tentang" class="button">Tentang</a> --}}
```

| Attribute | |
| --- | --- |
| `link` | The field's value (`$values['cta']`, a repeater row's `$row['link']` …). Nothing is printed when it's null or has no `url` (a page not live, a term in the trash). |
| `rel` | Added to the link's own (`nofollow`, `sponsored`, `ugc`, and `noopener noreferrer` with a new tab), each word once. |
| `target` | Instead of the link's (`_blank` when the editor ticked **Open in a new tab**). |

The text is the editor's, else the page's title in the page's language, else the address; a slot replaces it (an image, a card). Other attributes (`class`, `id`, `data-…`, `aria-…`) go on the `<a>`; `href` is always the link's. Everything printed is escaped. It runs no queries: the field's value already has the address, loaded with the page's other fields.

#### `<x-sunrice-cms::language-switcher>`

Links to the page shown in each language, from `Cms::localeUrls()` (no queries of its own), in the order of the site's languages:

```blade
<x-sunrice-cms::language-switcher class="language-switcher" />
```

```html
<nav aria-label="Languages" class="language-switcher">
    <ul>
        <li><span aria-current="true" lang="en">English</span></li>
        <li><a href="https://example.com/id/blog/halo" hreflang="id" lang="id">Bahasa Indonesia</a></li>
    </ul>
</nav>
```

Each language is named in its own words (`Locales::nativeName()`: its name in Settings → Languages or `locale_names`, or, named by its code only, "Bahasa Indonesia", "Deutsch"), and its link has `hreflang` (where it leads) and `lang` (how a screen reader says its name), and `dir` when its language is written in the other direction than the page's (`<a … lang="ar" dir="rtl">العربية</a>` on an English page), so its name shows the right way round. The current language isn't a link, since it would lead to the page you're on, but it's in the list with `aria-current="true"` (the current item of a set, not a page of the site's navigation), so everyone hears which one is selected. The `<nav>`'s label is the site's words, `sunrice-cms::site.languages.label` ("Languages", "Bahasa"; see [The site's words](#the-sites-words)).

| Attribute | |
| --- | --- |
| `variant` | `list` (default) or `dropdown`: the same links in a `<details>` disclosure, the current language as its `<summary>`. No script: a `<select>` that navigates would need an inline `onchange`, which a `Content-Security-Policy` without `'unsafe-inline'` blocks ([Security headers](#security-headers)), and does nothing without JavaScript. |
| `labels` | `name` (default) or `code`: "EN", "ID", each link keeping the name as its accessible name and `title` (`<abbr title>` for the current one). |
| `missing` | A language the page isn't in at all (with the main-language fallback off): `home` (default) links to that language's homepage (`data-home`), `hide` leaves it out. |
| `fallback-note` | On a link to an untranslated page (the main language's standing in, `data-fallback`), add a visually hidden "(not translated yet)", in the page's language, for screen readers. Style `.visually-hidden` (the starter templates do). Off by default, so nothing visible changes. |
| `label` | The `<nav>`'s label instead of the site's words. |

Other attributes (`class`, `id` …) go on the `<nav>`. It renders nothing when fewer than two languages are left to show: on a site with one language, on your app's own pages (where `Cms::localeUrls()` is empty: there's no page to translate), and with `missing="hide"` on a page in its language only. A listing's, term page's or search page's links keep the query string (filters, sort, page number): `/id/blog?page=2`. With the [page cache](caching.md#whole-pages) on, they keep only the parameters kept pages are told apart by (`PageCacheQuery::query()`: `page`, `sunrice-cms.cache.query` and Settings → Cache's), so `?utm_source=…` never ends up in kept links.

With a slot, the markup is yours; `$component->languages` lists the page's languages (`Sunrice\Cms\Site\PageLanguage`: `code` "pt_BR", `tag` "pt-BR" for `lang` and `hreflang`, `dir` (`ltr` or `rtl`), `name`, `url`, `current`, `fallback`, `home`; `$component->dir` is the page's):

```blade
<x-sunrice-cms::language-switcher missing="hide">
    <div class="langs">
        @foreach ($component->languages as $language)
            @if ($language->current)
                <strong aria-current="true" lang="{{ $language->tag }}">{{ $language->name }}</strong>
            @else
                <a href="{{ $language->url }}" hreflang="{{ $language->tag }}" lang="{{ $language->tag }}">{{ $language->name }}</a>
                @if ($language->fallback) <small>(English)</small> @endif
            @endif
        @endforeach
    </div>
</x-sunrice-cms::language-switcher>
```

#### `<x-sunrice-cms::whatsapp>`

A link that opens a WhatsApp chat (`https://wa.me/…`) with the site's number and a message about the page, which the visitor can still change before sending. The number is set in **Settings → Site → WhatsApp** (`SiteSettings::$whatsapp`, typed as people write it: `0812 3456 7890` or `+62 812 3456 7890`); without one the component renders nothing.

```blade
<x-sunrice-cms::whatsapp />                                          {{-- a button: the WhatsApp glyph and "Chat on WhatsApp" --}}
<x-sunrice-cms::whatsapp variant="floating" />                       {{-- a round button fixed in the bottom-right corner --}}
<x-sunrice-cms::whatsapp variant="floating" position="left" label="Chat with us" />
<x-sunrice-cms::whatsapp variant="link" label="Ask on WhatsApp" />   {{-- a plain link with the glyph --}}
<x-sunrice-cms::whatsapp variant="plain" class="btn btn-outline" />  {{-- the glyph and label, styled only by your classes --}}
<x-sunrice-cms::whatsapp message="Hi! I saw {title} ({query.utm_source}): {url}" query="variant, utm_source" />
```

```html
<a href="https://wa.me/6281234567890?text=Hi%2C%20I%27d%20like%20to%20ask%20about%20Sofa%3A%20https%3A%2F%2Facme.test%2Fsofa"
   target="_blank" rel="noopener" data-sunrice-whatsapp="{…}" class="sunrice-whatsapp sunrice-whatsapp--button">
    <svg class="sunrice-whatsapp__icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">…</svg>
    <span class="sunrice-whatsapp__label">Chat on WhatsApp</span>
</a>
```

| Attribute | |
| --- | --- |
| `variant` | `button` (default): the glyph and the label, as a green button. `floating`: a round button fixed in a bottom corner, the label visually hidden (it stays the link's accessible name and its `title`). `link`: the glyph and the label as a plain link. `plain`: the glyph and the label with no look of their own (the base rules are in `:where()`, so any class of yours wins), for a link styled like the site's other buttons. |
| `position` | For `floating`: `right` (default) or `left` (`bottom-right`, `bottom-left` too). |
| `label` | Instead of the site's words (`sunrice-cms::site.whatsapp.label`: "Chat on WhatsApp", "Chat di WhatsApp"). A slot replaces the label's text. |
| `message` | The message, a template with placeholders (below). Default: Settings → Site → WhatsApp → **Message** in the page's language, else the site's words (`sunrice-cms::site.whatsapp.message`: "Hi, I'd like to ask about {title}: {url}"). |
| `query` | Query parameters kept in `{url}` and read by `{query.NAME}`: `query="variant, utm_source"` or `:query="['variant']"`. Others never reach the message. |
| `phone` | Another number than the site's (normalized the same way). |
| `title`, `url` | Instead of the page's title and address. |
| `values` | More placeholders: `:values="['product' => $product->title]"` fills `{product}`. |
| `icon` | `:icon="false"` leaves out the glyph. |
| `href` | An address of your own that leads to WhatsApp (a route that counts the click or chooses among several numbers, then redirects to `wa.me`): the link goes there instead, and that address makes the message, so `phone`, `message` and the placeholders aren't used and the script leaves the link alone. Renders even without a site number. Only `http(s)` addresses and paths (`SafeUrl::isSafe()`). Sunrice Commerce's product button works this way. |

Other attributes (`class`, `id`, `data-…`) go on the `<a>`. The link always opens in a new tab with `rel="noopener"`; nothing is tracked or loaded from elsewhere (the glyph is inline SVG).

**Placeholders** (`Sunrice\Cms\Site\WhatsApp::fill()`): `{title}` is the page's title (its SEO title when it has one, the site's name on the homepage; on your app's own pages, the `title` attribute, else the browser's `document.title`); `{url}` is the page's address, without its query string but for the parameters named in `query`; `{query.NAME}` is the value of `?NAME=` in the visitor's address (only for names listed in `query`); and any name in `values`. A placeholder without a value is left out, with what it leaves behind: a line whose placeholders are all empty (`SKU: {sku}`), empty brackets (`Sofa ({variant})` → `Sofa`), a dash, dot or bar dangling at the end or start of the line (`Sofa — {price}` → `Sofa`) and double spaces. Lines without placeholders stay as written.

**Kept pages**: a page kept by the [page cache](caching.md#whole-pages) is one copy for every query string of its address (`?utm_source=…` gets the same kept page), so nothing from the query string is put in the rendered link: it's complete as rendered (the title and the address without its query, so it works without JavaScript), and a small inline script (printed once per page with the [CSP nonce](#content-security-policy), with the component's CSS) adds the `query` parameters to `{url}` and fills `{query.NAME}` from the visitor's own address in their browser. No visitor's data is ever kept in a page.

**Every page**: turn on **Show a floating WhatsApp button on every page** in Settings → Site → WhatsApp (`SiteSettings::$whatsappFloating`) and the floating button is printed by `<x-sunrice-cms::code place="body-end" />`, which the CMS's own pages and the starter templates' layout have (put it before `</body>` in your layout), whether or not [site code](#site-code) is on. A page that already shows a floating one (`variant="floating"` in its template) doesn't get a second.

**Restyling**: CSS custom properties on any ancestor (or `:root`): `--sunrice-whatsapp-color` (the button's green, `#198754`), `--sunrice-whatsapp-floating-color` (`#25d366`), `--sunrice-whatsapp-text`, `--sunrice-whatsapp-radius`, `--sunrice-whatsapp-size` (the floating button, `3.5rem`), `--sunrice-whatsapp-bottom` and `--sunrice-whatsapp-side` (its distance from the corner, `1rem`, plus the phone's safe area: raise `--sunrice-whatsapp-bottom` above a bottom navigation or buy bar), `--sunrice-whatsapp-z` (`60`), `--sunrice-whatsapp-shadow`, `--sunrice-whatsapp-focus`; or the classes `.sunrice-whatsapp`, `--button`, `--floating`, `--link`, `--left`, `--right`, `__icon`, `__label`. The floating button isn't printed on paper.

**In code** (`Sunrice\Cms\Site\WhatsApp`, `@api`):

```php
use Sunrice\Cms\Site\WhatsApp;

$whatsapp = app(WhatsApp::class);
$whatsapp->number();                        // '6281234567890' (Settings → Site), or null
$whatsapp->message('id');                   // the default message in a language
WhatsApp::normalize('0812-3456-7890');      // '6281234567890': digits with the country code; a leading 0 is Indonesian (62)
WhatsApp::fill('Hi {product} ({variant})', ['product' => 'Sofa']); // 'Hi Sofa'
WhatsApp::link('6281234567890', 'Hi');      // 'https://wa.me/6281234567890?text=Hi'
```

**From JavaScript**: the link carries its parts in `data-sunrice-whatsapp` (`phone`, `message`, `values`, `query`). Dispatch `sunrice:whatsapp` on it to change placeholder values, and the link is rebuilt with them (a plugin keeps a product's chosen option current this way):

```js
link.dispatchEvent(new CustomEvent('sunrice:whatsapp', { detail: { values: { variant: 'Charcoal', quantity: '2' } } }));
```

`window.SunriceWhatsApp.init(element)` sets up links added to the page later.

### Filtering entries

`<x-sunrice-cms::entry-filter>` lists a collection's entries filtered, sorted and paginated by the address (`/shop?q=kettle&topic[]=kitchen&price_max=100&sort=cheap`), so a result can be shared or bookmarked and works without JavaScript. Put it on a listing page's template:

```blade
<x-sunrice-cms::entry-filter collection="shop" :per-page="12"
    :filters="[
        'q' => 'search',
        'topic' => ['type' => 'terms', 'taxonomy' => 'topics', 'hide_empty' => true],
        'color' => ['type' => 'select', 'multiple' => true],
        'price' => ['type' => 'range', 'label' => 'Price'],
        'made' => ['type' => 'date_range', 'field' => 'made_on'],
        'sale' => ['type' => 'toggle', 'label' => 'On sale'],
    ]"
    :sorts="['new' => ['label' => 'Newest', 'order' => 'latest'], 'cheap' => ['label' => 'Price, low to high', 'order' => 'price'], 'dear' => '-price']" />
```

Without a slot it prints a plain, accessible form (labels for every input, fieldsets with legends for groups, a `role="search"` form), the applied filters as links that remove each one and *Clear all*, the number of results (`role="status"`), the entries as links and the page links. Its classes start `sunrice-entry-filter`; it has no styles of its own. With a slot, the markup is yours:

```blade
<x-sunrice-cms::entry-filter collection="shop" :filters="['q' => 'search', 'color' => 'select']" :sorts="['cheap' => 'price', 'dear' => '-price']">
    <form action="{{ $component->action }}">
        <label for="q">Search</label>
        <input id="q" type="search" name="q" value="{{ $component->filter('q')->value }}">
        <label for="color">Colour</label>
        <select id="color" name="color">
            <option value="">Any</option>
            @foreach ($component->filter('color')->options as $option)
                <option value="{{ $option['value'] }}" @selected($option['selected'])>{{ $option['label'] }}</option>
            @endforeach
        </select>
        <button>Show</button>
    </form>
    @if ($component->filtered())
        @foreach ($component->active as $chip)
            <a href="{{ $chip->removeUrl }}">{{ $chip->label }}: {{ $chip->value }} ×</a>
        @endforeach
        <a href="{{ $component->clearUrl() }}">Clear all</a>
    @endif
    @foreach ($component->entries as $product) … @endforeach
    {{ $component->entries->links() }}
</x-sunrice-cms::entry-filter>
```

| Attribute | |
| --- | --- |
| `collection` | The collection's handle (required). |
| `filters` | Query string name => type, or an array with `type`, `field` (default: the name), `label` (default: the name as a headline) and the type's own keys. |
| `sorts` | Query string value => order (`latest`, `oldest`, `alphabetical`, `ordered`, a field, `-field`, or several comma-separated), or `['label' => …, 'order' => …]`. The first is the default; none: the collection's own order. |
| `per-page` | Entries per page (default: the collection's *Entries per listing page*). |
| `page-name`, `sort-name` | The query string's page number (`page`) and sort (`sort`) names. |
| `where`, `terms` | Fixed conditions, as on `entries`. |

| Type | Reads | Filters |
| --- | --- | --- |
| `search` | `?q=words` | `search()`: title and field text. |
| `terms` | `?topic[]=slug` (`multiple: false`: `?topic=slug`) | Entries with any of the terms, or the terms under them (`whereTerm(..., includeChildren: true)`). Options: the taxonomy's terms (`taxonomy`, default the name) by slug in the page's language, each with `count` and `depth`; counts include the entries of the terms under each one, as the filter finds them; `hide_empty` leaves out terms without entries, but never the parents of a term that has some. |
| `select` | `?color=red` (`multiple: true`: `?color[]=red&color[]=blue`) | The field equals one of the values; a select field with several choices holds any of them. Options: `options` given (value => label, or `[value, label]` rows), else the field's own; without either, any value. |
| `range` | `?price_min=10&price_max=100` | Number fields between the two (either may be left out). `options` (values, value => label or `[value, label]` rows): the steps offered, as `$filter->options` (the CMS's own markup shows selects); any number still filters, but only a step is kept by the page cache. |
| `date_range` | `?made_from=2026-01-01&made_to=2026-01-31` | Date fields from the start of one day to the end of the other (`options` as for `range`). |
| `toggle` | `?sale=1` | The field is on. |

Only the filters declared are read, and only values among a filter's options (numbers for ranges, `YYYY-MM-DD` dates); anything else is ignored, so a link can't make it query what you didn't offer. A terms filter also takes a term's slug in another language, or its id, as that term (shown in the page's language): `/id/properties?listing_type=for-sale` works as `?listing_type=dijual` does, so a [menu link with filters](menus.md) or a language switcher keeps them. Other query string parameters are kept by the links and the form, and `Cms::localeUrls()` keeps a listing's or term page's query string. With the [page cache](caching.md#whole-pages) on, add the filters' parameters (and the sort's) to `sunrice-cms.cache.query` so each result is kept apart. Only values among a filter's own are kept (a term, an option, a range's `options` step, a sort; the filter says so with `PageCache::read()`); a page given a value the filter ignores, or one of any number, date or text (a range without `options`, a search, a select without options), is shown but not kept (`PageCache::dontKeep()`), so made-up values can't fill the cache store. A page number past the last is a 404.

The query string names are the template's: `filters` keys (and `_min`/`_max`, `_from`/`_to` for ranges), `sort-name` (`sort`) and `page-name` (`page`). Write them down for editors (the Guide's menus page tells them to copy a filtered page's address), as they link to filtered listings.

In the slot: `$component->entries` (a paginator of `EntryTranslation`s), `->filters` (`Filter\FilterControl`: `name`, `type`, `field`, `label`, `multiple`, `value`, `options` with `value`, `label`, `selected` (and `count`, `depth` for terms), `inputs` (input names: `['value' => 'topic[]']`, `['min' => 'price_min', 'max' => 'price_max']`), `id()`, `applied()`), `->filter('q')`, `->sorts` (`Filter\SortChoice`: `value`, `label`, `order`, `selected`) with `->sortName`, `->active` (`Filter\ActiveFilter`: `filter`, `label`, `value`, `removeUrl`), `->filtered()`, `->clearUrl()`, `->action` (this page), `->others` (the other query parameters) and `->query()` (the filtered `EntryQuery`, for a count or a map).

In hierarchical collections, `$entry->entry->parent`, `->children` and `->ancestors()` (top-down) give breadcrumbs and sub-menus. `$entry->shownIn($locale)` is what a visitor reading a language sees of an entry: its live translation there, else (with the [main-language fallback](#untranslated-pages)) the main language's, whose `url()` is its page at that language's address; null when it isn't live:

```blade
@foreach ($entry->entry->ancestors() as $ancestor)
    @if ($crumb = $ancestor->shownIn($locale))
        <a href="{{ $crumb->url() }}">{{ $crumb->title }}</a> ›
    @endif
@endforeach
@foreach (Cms::entries('pages')->childrenOf($entry->entry)->ordered()->get() as $child)
    <a href="{{ $child->url() }}">{{ $child->title }}</a>
@endforeach
```

## Data for JavaScript

A script on a page (a map's pins, a gallery, cards a "load more" button adds) or a small JSON route of your app's needs the content as plain arrays. `toData()` gives them, from what templates get: the live version (the draft in a [preview](#previews)), in the page's language with the [main language standing in](#untranslated-pages), with the same URLs. It's explicit: Eloquent's `toArray()` and `toJson()` are the models' own, hold stored data, and are never meant for a page.

```php
Cms::toData(Cms::entries('places')->limit(50)->get(), ['location', 'photo']); // a list
Cms::toData(Cms::entries('blog')->latest()->paginate(6), ['image']);            // ['data' => [...], 'meta' => [...]]
$entry->toData(['price', 'gallery']);   // one entry (the page's $entry too)
$term->toData();                        // a Term (in the page's language, or ->toData('id')); a TermTranslation's too
$media->toData();                       // see the panel's media docs
```

`Cms::toData($items, $fields = [])` takes a collection, an array or a paginator of entries, terms or media (anything else in it is left out), and gives each one's `toData()`; `$fields` are the entries' field handles to add. A paginator (`->paginate()`, the `$entries` of listing and term pages, the search page's `$results`) gives `data` and `meta`:

```json
{"data": [ … ], "meta": {"current_page": 1, "last_page": 4, "per_page": 6, "total": 21, "next_url": "https://example.com/blog?page=2", "prev_url": null}}
```

**An entry** (`EntryTranslation::toData(array $fields = [])`):

| Key | |
| --- | --- |
| `id` | the entry's id (the same in every language) |
| `locale` | the language its content is in: the main language's on an untranslated page |
| `title`, `slug` | the live ones (the draft's in a preview) |
| `url` | its page, as `url()` gives it (null without one, or never published) |
| `collection` | the collection's handle |
| `published_at` | ISO 8601 (`2026-10-19T09:30:00+00:00`), or null |
| `parent_id` | the parent entry's id, or null |
| `terms` | its own terms by taxonomy handle, `{"topics": [term, …]}`, as `$entry->terms` gives them |
| `fields` | only when `$fields` names some: those fields by handle (handles the blueprint doesn't have are left out) |

**A term**: `id`, `taxonomy` (handle), `locale` (its translation's language), `title`, `slug` and `url` in the page's language (the main language's standing in, as `$term->title()`), and `parent_id`.

**Fields** are converted from `values()`, by kind:

| Field | Gives |
| --- | --- |
| text, textarea, number, toggle, select | the value as it is (a select with several choices: the list of values) |
| date | ISO 8601 |
| rich text | the cleaned HTML templates print |
| code | the string, as typed: insert it as text, never as HTML |
| link | `{type, url, label, title, new_tab, rel}` |
| media | its data (`Media::toData()`), or a list; files in the trash are left out, as templates leave them out |
| entries | each one's data **without fields**, so links never go round in circles; or a list |
| terms | each one's data, or a list |
| group | an object of its fields, converted the same way |
| repeater | a list of rows, each an object of its fields (hidden rows left out) |
| flexible | a list of `{type, key, values}`, `values` its fields (hidden blocks left out) |

Only fields the blueprint (or a block's fieldset) defines come out, never anything else stored. More keys may be added to these shapes later; none will be renamed or removed without a note in the changelog.

**Costs.** Entries from `Cms::entries()` (and listing, term and search pages) share one `HydrationContext`, so a list of 50 with their media, linked entries and terms costs the same few queries as a list of 2 (see [Using fields in code](fields.md#using-fields-in-code) for entries you load yourself).

### In a template

`@json` prints JSON safe for an attribute in single quotes and inside a `<script>` (it escapes `<`, `>`, `&` and quotes). It takes one expression and splits it at commas, so put the data in a variable first:

```blade
@php($pins = Cms::toData(Cms::entries('places')->get(), ['location']))
<div id="map" data-pins='@json($pins)'></div>

<script type="application/json" id="gallery-data">@json($entry->toData(['gallery']))</script>
<script nonce="{{ cms_nonce() }}">
    const pins = JSON.parse(document.getElementById('map').dataset.pins);
    const gallery = JSON.parse(document.getElementById('gallery-data').textContent).fields.gallery;
    for (const image of gallery) { /* image.url, image.srcset, image.alt, image.sizes.medium.url … */ }
</script>
```

A JSON `<script type="application/json">` never runs, so it needs no nonce; the script reading it does, under the site's [Content-Security-Policy](#content-security-policy).

### A small JSON route

For "load more", a route of your app's in `routes/web.php` (your routes come before the CMS's). The CMS adds no routes of its own for this: there's no API.

```php
use Sunrice\Cms\Content as Cms;

Route::get('/places.json', fn () => Cms::toData(
    Cms::entries('places')->latest()->paginate(12),
    ['location', 'photo'],
));
```

`/places.json?page=2` gives the second page, its `meta.next_url` the third. It shows only live entries, as the site does; set the app's locale (or `->locale('id')`) for another language. The [page cache](caching.md) keeps only the CMS's own pages, so this route runs on every request: add `->remember()` to keep the query's ids in the site's cache.

### Filtering with JavaScript

To filter without reloading the page, either filter in the browser or ask a JSON route for the matches. Without JavaScript, [`<x-sunrice-cms::entry-filter>`](#filtering-entries) does it through the address, works with the page cache and needs no code: use `toData()` only when results should change as the visitor clicks.

| | Use it for |
| --- | --- |
| In the browser | a few hundred entries at most: all of them come with the page once, then filtering is instant |
| On the server | more entries, or filters on many fields: the database finds the matches and only a page of them is sent |
| `<x-sunrice-cms::entry-filter>` | results that can wait for a page load, shareable and bookmarkable |

**In the browser.** Give the page every entry with the fields the filters need, and filter the list in a script. An entry's terms come grouped by taxonomy handle, so filtering by a term needs nothing more:

```blade
@php($homes = Cms::toData(Cms::entries('properties')->get(), ['price', 'bedrooms']))
<div id="homes" data-homes='@json($homes)'></div>

<script nonce="{{ cms_nonce() }}">
    const homes = JSON.parse(document.getElementById('homes').dataset.homes);

    function matching({ maxPrice, location }) {
        return homes.filter((home) =>
            (maxPrice === null || home.fields.price <= maxPrice)
            && (location === null || (home.terms.locations ?? []).some((term) => term.slug === location)));
    }

    console.log(matching({ maxPrice: 500000, location: 'canggu' }));
</script>
```

**On the server.** A route of your app's runs the query with the [query methods](#querying-entries) and returns a page of matches; the script fetches it as the visitor changes a filter:

```php
use Illuminate\Http\Request;
use Sunrice\Cms\Content as Cms;

Route::get('/homes.json', function (Request $request) {
    $homes = Cms::entries('properties')
        ->when($request->integer('max_price'), fn ($q, int $max) => $q->where('price', '<=', $max))
        ->when($request->string('location')->toString(), fn ($q, string $slug) => $q->whereTerm('locations', $slug))
        ->latest();

    return Cms::toData($homes->paginate(12), ['price', 'bedrooms', 'gallery']);
})->middleware('throttle:60,1');
```

```blade
<script nonce="{{ cms_nonce() }}">
    async function search(filters) {
        const response = await fetch('/homes.json?' + new URLSearchParams(filters), { headers: { Accept: 'application/json' } });
        const { data, meta } = await response.json();

        return { homes: data, more: meta.next_url };   // fetch meta.next_url for "load more"
    }
</script>
```

- Read each filter yourself and pass it to a query method (`where()`, `whereTerm()`, `whereContains()`, `search()`): never hand the request to the query whole, so visitors can only filter on what you chose.
- It gives only live entries, as the site does. The route is public, so keep a rate limit on it (`throttle`), and add `->remember()` to the query when the same filters come often.
- Under the site's [Content-Security-Policy](#content-security-policy), `fetch` to your own site needs nothing more (`connect-src 'self'`).

## Search

`/search?q=…` (and `/{locale}/search`) searches the live entries that have pages, in that language (with the [main-language fallback](#untranslated-pages), the main language's of entries not live in it, linked at that language's address): their title and field text (the words only: no field handles, HTML tags, addresses or SEO; nor rows and blocks hidden from the site, a block's id, kind or key, or a link's kind: a link counts by its text), every word in any order, plurals as their singular and [synonyms](search.md#how-words-are-matched) too; titles holding what was typed first, then newest first. A search that finds nothing gets a [Did you mean](search.md#did-you-mean). It renders with `cms.search`, or the CMS's plain page, with [what the search page gets](#the-search-page-gets). Search pages are never indexed or kept by the page cache, and one visitor may search `per_minute` times a minute, everyone together `per_minute_global` times. Your app's own `/search` route wins; the search page wins over an entry at that address.

Each database matches a word its own way, with the full-text index the CMS's migrations make on entry translations: MySQL and MariaDB with the FULLTEXT index in boolean mode (words starting with it), Postgres with the GIN index (the `simple` dictionary: every language, prefix matches), and SQLite, for development only, by matching the word anywhere (`%` and `_` aren't wildcards); a word an index can't take (under three characters, with punctuation, an InnoDB stopword) is matched with `LIKE`. The same search within a minute is answered from the [site cache](caching.md) (ids and counts only), gone with the next change to content.

**[Site search](search.md)** has the details: matching, synonyms and popular searches, the live results under a search box (`/search/suggestions`, rate-limited on their own), and the components to build a search page with: `<x-sunrice-cms::search-box>` and `<x-sunrice-cms::search-results>`.

```php
// config/sunrice-cms.php
'search' => [
    'enabled' => env('SUNRICE_SEARCH', true),
    'path' => 'search',
    'collections' => null,   // handles; null: every collection with pages
    'per_page' => 10,
    'per_minute' => 30,         // searches per visitor
    'per_minute_global' => 300, // and for everyone together
    'synonyms' => [['kopi', 'coffee']],
    'popular' => ['en' => ['pricing'], 'id' => ['harga']],
    'suggestions' => ['enabled' => true, 'limit' => 5, 'per_minute' => 60, 'per_minute_global' => 600],
],
```

A search box with live results anywhere, and a search page's results:

```blade
<x-sunrice-cms::search-box />
<x-sunrice-cms::search-results :results="$results" :query="$query" />
```

`<x-sunrice-cms::search>` is the bare component, for a box or results whose markup is all yours:

```blade
<x-sunrice-cms::search>
    <form action="{{ $component->action }}" role="search">
        <input type="search" name="{{ $component->name }}" value="{{ $component->query }}">
    </form>
</x-sunrice-cms::search>

<x-sunrice-cms::search results collection="help" :per-page="20">
    @foreach ($component->results as $entry)
        <a href="{{ $entry->url() }}">{{ $entry->title }}</a>
    @endforeach
</x-sunrice-cms::search>
```

In code: `app(\Sunrice\Cms\Site\Search::class)->entries('coffee', ['blog'], perPage: 20, locale: 'id')`. Field text is kept when an entry is published (`search_text`, its first 20,000 characters).

## The site's words

What the CMS's own views say to visitors (the plain pages' **Newer** and **Older**, the search page, the language switcher's label, comments, the forms' **Send**, the reply emails, and the messages after posting) are translation keys, `sunrice-cms::site.*`, in English and Indonesian, shown in the page's language. To change them or add a language, put your own lines in `lang/vendor/sunrice-cms/{locale}/site.php` (only the keys you change):

```php
// lang/vendor/sunrice-cms/id/site.php
return ['comments' => ['post' => 'Kirim']];
```

Laravel's own lines (`pagination`, `validation`, `auth`, `passwords`, and the pagination view's words) come in English only; the CMS brings Indonesian ones, read like the app's own language files (only when a page needs them): the lines in your `lang/id/validation.php` win, line by line (lines it leaves out stay the CMS's), as do the lines in `lang/id.json`. Form and comment errors, and paginator links, are then in Indonesian on Indonesian pages.

## Previews

The entry editor's **Preview** opens the saved draft in its template through a signed link that works for 30 minutes, for anyone who has it. Previews are marked `noindex` and `Cache-Control: no-store, private`, so no cache keeps a draft. Save first to see changes.

### Drafts on the site

Signed-in panel users with `cms.entries.view-drafts` (and view access to the collection; the author and editor roles have it) see a small banner (labelled **Unpublished changes**) on a live page whose entry has unpublished changes, with a **View the unpublished changes** link; while looking at them, **View the live page** goes back. The editor's preview link shows the same banner: "Preview of unpublished changes" for a live page, "Preview of the draft" (labelled **Draft**) for one never published. `?draft` renders the draft the way a preview does: the view gets `$draft = true`, `Cms::page()->draft` is set, the body class gets `is-draft`, and the response is `noindex` and `Cache-Control: no-store, private`, never kept by the page cache. The banner is `sunrice-cms::draft-banner`, inserted right after `<body>`, so it works with any template.

## Security

### Security headers

Every response of the CMS's site routes (entry, listing and term pages, search, `sitemap.xml`, previews, the comment unsubscribe page, form and comment posts, 404s among them, kept pages too) carries the headers in `site.headers` (`config/sunrice-cms.php`):

| Header | Default | Why |
| --- | --- | --- |
| `X-Content-Type-Options` | `nosniff` | Browsers don't guess a type other than the one sent. |
| `X-Frame-Options` | `SAMEORIGIN` | Other sites can't frame your pages (clickjacking); your own can. |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | Other sites see only your origin, never the page's path or query. |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=()` | No page (nor a script in it) may ask for these. |
| `Content-Security-Policy` | none | Off by default: turn on the [site's policy](#content-security-policy) (`site.csp`), or set a policy string of your own here (`SUNRICE_SITE_CSP`), sent as is. |

Set one to `null` to leave it out, change its value, or add others. A header the response already has, set by your own middleware, is kept. Leave `Strict-Transport-Security` (HSTS) to your web server, or add it here once the whole site is on HTTPS (`'Strict-Transport-Security' => 'max-age=31536000'`). Your app's own routes (a `robots.txt` route, say) aren't touched; the panel sends its own ([panel security headers](../../admin/docs/security.md#security-headers)).

### Content-Security-Policy

The site's `Content-Security-Policy` is off by default, since what it must allow depends on your templates, scripts, embeds and Site code. Turn it on in `config/sunrice-cms.php`, ideally in report-only mode first (`SUNRICE_SITE_CSP_REPORT_ONLY=true`: browsers report in the console what it would block and block nothing), then look at every kind of page:

```dotenv
SUNRICE_SITE_CSP_ENABLED=true
```

```
default-src 'self'; script-src 'self' 'nonce-…'; style-src 'self' 'nonce-…'; style-src-attr 'unsafe-inline';
img-src 'self' data:; font-src 'self' data:; media-src 'self'; connect-src 'self'; frame-src 'self';
object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'self'
```

plus the origins of the media disk (S3, a CDN) in `img-src` and `media-src`, of `ASSET_URL` for scripts, styles, images and fonts, the [captcha](forms.md)'s when it's set up (Turnstile, reCAPTCHA or hCaptcha: their scripts and frames), and the Vite dev server's (`public/hot`) while you develop. Pages (HTML) get it, not the sitemap's XML, nor the framework's error page with the stack trace (a 500 with `APP_DEBUG`). Error pages get it too: the framework's own (an app without `resources/views/errors/404.blade.php`) have inline styles without the nonce and show unstyled, so give yours the site's stylesheet, as the starter templates' do, or `<style nonce="{{ cms_nonce() }}">`.

**Inline code uses a nonce**: a new one on every request (Laravel's `Vite::useCspNonce()`), so injected HTML can't run a script. What carries it:

- `@vite` tags, by themselves.
- The CMS's own pages' `<style>` blocks, the captcha's script, and `<x-sunrice-cms::code>`: [Site code](#site-code)'s `<script>` and `<style>` tags get it added (one that has a `nonce` keeps its own). So an analytics snippet's inline script runs; what it then loads from elsewhere needs its origin in `sources` (`'script-src' => ['https://www.googletagmanager.com']`, and `connect-src`, `img-src` for what it sends), or `'strict-dynamic'` in `script-src` to trust what a nonced script loads.
- Your templates' inline code: `<script nonce="{{ cms_nonce() }}">` (`cms_nonce()` is `''` while the policy is off or has no nonce, so the attribute can always be there). With a policy of your own (a middleware of yours calling `Vite::useCspNonce()`), print `Vite::cspNonce()` instead.
- `style=""` attributes are allowed (`style-src-attr 'unsafe-inline'`: the draft banner, rich text, snippets); they can't run code.

Inline event handlers (`onclick=""`, a `<select onchange>`) and `javascript:` links never run under a nonce. A snippet that needs them works only with `'unsafe-inline'`, which browsers ignore while a nonce is in the policy: set `nonce` to `false` and add `'unsafe-inline'` to `script-src` and `style-src` (the CMS's plain pages have inline styles too). That's weaker: any script injected into a page runs.

```php
'site' => [
    'csp' => [
        'enabled' => env('SUNRICE_SITE_CSP_ENABLED', false),
        'report_only' => env('SUNRICE_SITE_CSP_REPORT_ONLY', false),
        'report_uri' => env('SUNRICE_SITE_CSP_REPORT_URI'),
        'nonce' => true,
        'sources' => [
            'img-src' => ['https:'],                               // images from anywhere
            'frame-src' => ['https://www.youtube-nocookie.com'],   // embeds
            'script-src' => ['https://www.googletagmanager.com'],
        ],
    ],
],
```

**With the page cache**: a kept page would repeat the nonce it was rendered with, so the CMS stores it with a placeholder and puts the serving request's nonce back (`CspNonceReplacer`, see [Whole pages](caching.md#whole-pages)): every visitor still gets a new one. Clear the kept pages after turning the policy on or off or changing its sources. A CDN that keeps pages can't do that: see [CDNs and reverse proxies](caching.md#cdns-and-reverse-proxies).

### The Host header

Whoever sends a request chooses its `Host` header, so the site never puts it in what it sends back where a cache or proxy could keep it for everyone: its redirects to its own pages (`/en/about` to `/about`, `/about/` and `/index.php/about` to `/about`, plain addresses to the main language's prefix, redirects editors made to a path) are host-relative (`Location: /about`), and the sitemap's addresses are on `APP_URL`. Pages still print links from `url()`, so also turn on Laravel's `TrustHosts` middleware (`$middleware->trustHosts()` in `bootstrap/app.php`; it trusts `APP_URL`'s host and its subdomains) or have your web server answer only your own host names. A `robots.txt` route of your own should name the sitemap with `Sunrice\Admin\Support\AppUrl::route('sunrice.cms.sitemap')`, not `url()`.

### Sending visitors back

Forms and comments send visitors back to the page they posted from, which Laravel reads from the `Referer` header (`url()->previous()`), and a page on another site could name itself there. They go back only to a page on this site (a path, or the scheme, host and port of the request or `APP_URL`); otherwise forms go to `/` and comments to the entry's page. Your own controllers can do the same with `Sunrice\Cms\Support\SafeUrl` (`@api`):

```php
use Sunrice\Cms\Support\SafeUrl;

SafeUrl::isLocal('https://evil.example/x'); // false; '/about' and this site's own URLs are true
return redirect()->to(SafeUrl::previous('/thanks')); // the previous page when it's on this site, else /thanks
```

`SafeUrl::isSafe($url)` is the looser check for links editors type: any http(s), `mailto:` or `tel:` address, or a path, never `javascript:`.


### Sessions

A visitor gets a session (a row in the `sessions` table with Laravel's `database` driver, a file with `file`) and its cookies (`config('session.cookie')` and `XSRF-TOKEN`) only when a page needs one, so reading pages without forms writes nothing and sets no cookie, kept pages too. A session is started and kept, as Laravel does, when the page:

- prints the CSRF token: a form (`<x-sunrice-cms::form>`), the comment form, the comment unsubscribe page, `@csrf` or `csrf_token()` in your templates, or a kept page whose form gets the visitor's own token;
- puts or flashes something in the session (errors, old input, a thank-you message, `session()->put()` in your own code);
- is shown to someone signed in.

Visitors who already have a session cookie keep their session across `GET` and `HEAD` requests without overwriting concurrent session writes (such as intended redirect URLs or flash data saved by another in-flight request): unchanged requests skip saving until a periodic lifetime touch is due, and requests with changes reload the latest session and merge only their own diff. Requests other than `GET` and `HEAD` (form and comment posts) get Laravel's normal session. A visitor who opens a page with a form gets their session then, so the form sends as before.

This is `Sunrice\Cms\Site\StartSessionWhenNeeded`, Laravel's `StartSession` for the site's routes: they run in the `sunrice-cms.site` middleware group, made on the first request from `sunrice-cms.site.middleware` (`['web']`) with it in place of `StartSession`. The panel and your own routes keep Laravel's. To give every visitor a session as before (say, a template reads `session()->getId()` or JavaScript reads the `XSRF-TOKEN` cookie on pages without a form), set `sunrice-cms.site.lazy_sessions` to `false` (`SUNRICE_LAZY_SESSIONS=false`).

## Audience-aware rich text

A site plugin can bind a request-scoped `Sunrice\Cms\Site\ContentAudience` and share
`sunriceAudienceRoles` as a list of role names on authenticated editor pages. The CMS then
offers **Audience** for selected blocks and **Paywall divider** for the remaining rich text
in a field. Content Restriction supplies the account rules and the guest prompt.

Use `$values`, `$translation->values()` or `toData()` for visitors. The CMS checks the policy
during hydration, before resolving media or links. `fields()` controls the entry data that
reaches hydration and mapped SEO fields. `search()` lets a policy omit even teaser matches.
The public text index and field-derived metadata omit audience blocks and text after the
divider. With no policy, marked blocks and the suffix stay hidden. Trusted editor previews
show all sections.

Keep raw models, `completeData()`, the editor payload and draft data out of public responses.
Set explicit SEO fields only to text intended for everyone. Serve confidential downloads
through an authorized endpoint. A public file URL remains public even when its link is hidden.
