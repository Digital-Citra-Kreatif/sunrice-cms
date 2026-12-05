# Site search

The CMS searches the site's pages: every live entry of a collection with pages (or the collections in `sunrice-cms.search.collections`), in the page's language. It has a search page (`/search?q=…`, `/{locale}/search`), live results under a search box, and Blade components to build your own search page or put a box anywhere. See [Search](site.md#search) for how the page is served, cached and limited.

## How words are matched

`Sunrice\Cms\Site\Search` (`@api`) reads what a visitor types the way `Sunrice\Cms\Site\SearchWords` (`@api`) splits it:

- **Every word, in any order.** "tea green" finds "Green tea"; each word may be in the title or the field text ("java tea" finds "Green tea" whose intro says "Leaves from Java"). An entry must hold every word; a word that's in nothing finds nothing (and gets a [Did you mean](#did-you-mean)).
- **Plurals as their singular.** English plurals (`guides` → `guide`, `boxes` → `box`, `stories` → `story`, `shelves` → `shelf`) and Indonesian doubling (`buku-buku` → `buku`) also match their plain form (`SearchWords::stems()`).
- **Synonyms.** Words a site treats as one, in groups: a visitor typing any word of a group finds pages holding any other. Handy for a site whose visitors search in another language than its pages are written in:

  ```php
  // config/sunrice-cms.php
  'search' => [
      'synonyms' => [['kopi', 'coffee'], ['harga', 'price', 'pricing']],
  ],
  ```

- **Small words** ("the", "for", "untuk", "yang" …) are skipped unless nothing else is left, and at most six words are matched (`SearchWords::MAX_WORDS`).
- **Order.** Entries whose title holds what was typed come first, then those whose title holds more of the words (in any form), then the newest.

Each database matches a word its own way, with the full-text index the CMS's migrations make: MySQL and MariaDB with the FULLTEXT index in boolean mode (words *starting with* it), Postgres with the GIN index (`simple` dictionary, prefix matches), and SQLite (development) by matching the word literally anywhere (`%` and `_` aren't wildcards). A word an index can't take (shorter than three characters, holding punctuation, an InnoDB stopword such as `about`) is matched with `LIKE` on every database.

```php
app(Search::class)->entries('green tea', ['blog'], perPage: 20, locale: 'en'); // a paginator of EntryTranslation
app(Search::class)->collections('green tea');  // [['handle' => 'blog', 'title' => 'Blog', 'count' => 3], …], most first
app(Search::class)->count('green tea');
app(SearchWords::class)->groups('kopi prices'); // [['kopi', 'coffee'], ['prices', 'price', 'harga', 'pricing']]
```

`Cms::entries()->search($text)` (the [query builder](site.md#querying-entries)) still matches what's typed literally, as before; use `Search` for what visitors type.

## Did you mean

When a search finds nothing, `Search::suggest($query)` replaces each word the site doesn't have by the closest one it does (one letter off for short words, two or three for longer ones), and offers the result only when it finds something: "cofee gide" → "coffee guide". The words come from the titles and the start of the text of the live entries searched (the newest 2,000, in the visitor's language, nothing hidden from them, no drafts) and the synonyms, kept in the site cache for ten minutes (`Search::vocabulary()`).

## The search page

`/search?q=…` renders `cms.search` (yours) or the CMS's plain page. Both use the components below: the search box, then the results. The page's `<title>` is "Results for “…”" (`sunrice-cms::site.search.title_query`), so the browser tab says what was searched. `?collection=blog` shows one collection's results (only collections searched; anything else is ignored). Templates get `$query`, `$results` (a paginator), `$collection` (the collection shown, or null), `$title`, `$locale` and `$page` ([what the search page gets](site.md#the-search-page-gets)).

```blade
{{-- resources/views/cms/search.blade.php --}}
@extends('cms.layout', ['seoTitle' => $title])

@section('content')
    <h1>{{ __('Search') }}</h1>
    <x-sunrice-cms::search-box :value="$query" :autofocus="$query === ''" />
    <x-sunrice-cms::search-results :results="$results" :query="$query" />
@endsection
```

## Components

The components work without JavaScript and without any CSS of the theme's: they print plain, accessible markup with classes to style, and a small default stylesheet once per page (every rule inside `:where()`, so any rule of the theme wins; `:styles="false"` leaves it out).

### `<x-sunrice-cms::search-box>`

A `role="search"` form to the search page. As one types (two characters or more, after a 350 ms pause), it lists the first results under the input with their image and collection, "Did you mean …" when nothing matches, and a link to all results. Arrow keys move through the results, Enter opens the one chosen (or searches), Esc closes them; screen readers hear the count through a `role="status"` element. The input has `enterkeyhint="search"` and at least a 16px font (no zoom on phones), and focusing it again puts the cursor at the end of what was typed. Its script (about 6 KB, no dependencies) is printed once, only on pages with a search box, with the [CSP nonce](site.md#content-security-policy).

```blade
<x-sunrice-cms::search-box />
<x-sunrice-cms::search-box class="header-search" :placeholder="__('Search the help')" collection="help" />
<x-sunrice-cms::search-box :live="false" />  {{-- just the form --}}
```

| Attribute | |
| --- | --- |
| `live` | `false`: no live results (also off with `search.suggestions.enabled`). |
| `collection` | Handles (`"help,faq"` or an array): live results from these only. |
| `placeholder`, `label`, `button` | The input's placeholder, its (visually hidden) label, the button's text. |
| `id` | The input's id (`sunrice-search`, then `sunrice-search-2` …). |
| `name` | The query string's name (`q`). |
| `value` | What's in the input (else `?q=`). |
| `delay` | Milliseconds of pause before asking (350). |
| `autofocus`, `styles` | Focus the input on load; `false`: no default styles. |

Other attributes (`class`, `aria-*` …) go on the `<form>`.

| Hook | |
| --- | --- |
| `form.sunrice-search-box` (`--live` with live results) | `[data-sunrice-search-box]` holds the live results' address, `data-locale`, `data-delay`, `data-collection`. |
| `.sunrice-search-box__input` | `[data-sunrice-search-input]`, `role="combobox"` with `aria-expanded`, `aria-controls`, `aria-activedescendant`. |
| `.sunrice-search-box__button`, `__label`, `__field` | |
| `.sunrice-search-box__panel` | `[data-sunrice-search-panel]`, `hidden` while closed. |
| `.sunrice-search-box__results` | `[data-sunrice-search-results]`, `role="listbox"`; each `.sunrice-search-box__option` (`role="option"`, `data-url`, `.is-active` and `aria-selected="true"` when chosen) holds `__link`, `__image`, `__title`, `__type`. |
| `.sunrice-search-box__empty`, `__suggestion`, `__all` | "No results for …", "Did you mean …", "See all 12 results". |
| `.sunrice-search-box__status` | `[data-sunrice-search-status]`, `role="status"`, visually hidden. |
| `sunrice:search` event | Fired on the form after each answer: `event.detail` is `{ query, count, suggestion }`. |
| `window.SunriceSearchBox.init(form)` | Sets up a box added to the page later. |

The options' markup is the server's: copy `vendor/sunrice/cms/resources/views/search-suggestions.blade.php` to `resources/views/cms/search-suggestions.blade.php` to change it. It gets `$results` (a list of `SearchResult`), `$query`, `$count` and `$locale`.

### `<x-sunrice-cms::search-results>`

A search's results, ready to show: the count (`role="status"`), a filter by collection (links "All 12 · Blog 8 · Help 4", the one shown with `aria-current="page"`) when the results come from more than one collection, each result with its collection's name, its title and an excerpt of its text around the words searched (escaped, the words in `<mark>`) and its image when it has one, then page links ("Page 2 of 5"). When nothing matches: "No results for “…”", Did you mean, tips (check the spelling, fewer words, a more general word), **Clear search** and [popular searches](#popular-searches). Before a search, the popular searches.

```blade
<x-sunrice-cms::search-results />                                   {{-- searches ?q= itself --}}
<x-sunrice-cms::search-results :results="$results" :query="$query" /> {{-- the search page's --}}
<x-sunrice-cms::search-results collection="help" :per-page="20" :images="false" :excerpt="240" />
```

| Attribute | |
| --- | --- |
| `results`, `query` | A paginator from `Search::entries()` and what was searched; without them it searches `?q=` (in `?collection=` when that's one of those searched). |
| `collection` | Handles: search these only. |
| `per-page`, `page-name` | Results per page (`search.per_page`), the page number's name (`page`). |
| `filter` | `false`: no filter by collection. |
| `images` | `false`: no images. |
| `excerpt` | The excerpt's length in characters (160); `0`: none. |
| `popular` | Searches to offer instead of `search.popular`. |
| `styles` | `false`: no default styles. |

With a slot, the markup is yours, with what it worked out: `$component->items` (a list of `SearchResult`), `->results` (the paginator), `->query`, `->filters` (each `handle`, `title`, `count`, `url`, `current`; empty when there's nothing to filter), `->suggestion` and `->suggestionUrl`, `->popular` (each `query`, `url`), `->clearUrl`.

```blade
<x-sunrice-cms::search-results>
    @foreach ($component->items as $result)
        <a href="{{ $result->url }}">{{ $result->title }}</a> <small>{{ $result->type }}</small>
        <p>{{ $result->excerpt }}</p>
    @endforeach
</x-sunrice-cms::search-results>
```

Classes: `.sunrice-search-results` (`--empty` when nothing matches), `__count`, `__nav` / `__filters` / `__filter` / `__filter-count`, `__list` (an `<ol>`), each `.sunrice-search-result` (`data-collection`) with `__image`, `__body`, `__type`, `__title`, `__excerpt`; `__pages`, `__previous`, `__page`, `__next`; `__empty`, `__empty-title`, `__suggestion`, `__tips`, `__clear`, `__popular-title`, `__popular`.

`Sunrice\Cms\Site\SearchResult` (`@api`) is one result: `title` and `excerpt` (`HtmlString`s, escaped, words in `<mark>`), `url`, `collection` (handle), `type` (the collection's name in the page's language), `image` (a `Media` or null: the field the collection's SEO settings name for the share image, else a field named `image`, else the entry's own share image), `thumbnail()` and `plainTitle()`; `SearchResult::many($entries, $query)` makes them for a page of results, reading their images at once. `SearchWords::highlight($text, $query)` and `SearchWords::excerpt($text, $query, $length)` mark words in any plain text.

### `<x-sunrice-cms::search>`

The bare component, for markup entirely your own: `$component->action`, `->name`, `->query` and, with `results`, `->results` ([Search](site.md#search)).

### Styling

Set the custom properties on the components (or any ancestor), or write rules for the classes:

```css
.sunrice-search-box, .sunrice-search-results {
    --sunrice-search-border: var(--border);   /* lines and inputs */
    --sunrice-search-muted: var(--muted);     /* counts, types, excerpts */
    --sunrice-search-surface: var(--surface); /* the input and the live results' panel */
    --sunrice-search-text: var(--text);
    --sunrice-search-accent: var(--accent);   /* "Did you mean", "See all" */
    --sunrice-search-active: rgb(0 0 0 / 0.06); /* the chosen live result */
    --sunrice-search-mark: #fde68a;           /* marked words */
    --sunrice-search-mark-text: inherit;
    --sunrice-search-radius: 0.5rem;
    --sunrice-search-gap: 0.75rem;
    --sunrice-search-thumb: 4rem;             /* result images */
    --sunrice-search-shadow: 0 0.5rem 1.5rem rgb(0 0 0 / 0.12);
}
```

The starter templates' `site.css` maps them to the site's own colours.

## Live results endpoint

`GET /search/suggestions?q=…&locale=id[&collection=blog,help][&format=html]` (route `sunrice.cms.search.suggestions`; the path follows `search.path`) is what the search box asks. It answers JSON:

```json
{
  "query": "coffee", "count": 12, "message": "12 results",
  "url": "https://example.com/search?q=coffee", "more": "See all 12 results",
  "results": [{ "title": "Coffee guide", "url": "…", "type": "Blog", "collection": "blog", "image": "…" }],
  "html": "<li class=\"sunrice-search-box__option\" role=\"option\" …>…</li>",
  "suggestion": null, "suggestion_url": null, "suggestion_message": null
}
```

or, with `format=html`, the options' HTML alone. It lists only what the search page would show the visitor (live entries of the collections searched, in that language, nothing `Cms::hideEntriesUsing()` hides from them); fewer than two characters find nothing. It's rate-limited apart from the search page (`search.suggestions.per_minute` per IP address, `per_minute_global` for everyone; a 429 answers `{"message": …}`), sent with `Cache-Control: no-store, private` and `X-Robots-Tag: noindex, nofollow`, and never kept by the page cache.

## Popular searches

```php
'search' => [
    'popular' => ['pricing', 'contact'],                                 // every language
    'popular' => ['en' => ['pricing', 'contact'], 'id' => ['harga', 'kontak'], '*' => []], // by language
],
```

At most ten, shown before a search and when nothing is found (`Search::popular($locale)`).

## Configuration

| Key | Default | |
| --- | --- | --- |
| `search.synonyms` | `[]` | Groups of words searched as one. |
| `search.popular` | `[]` | Searches to offer: a list, or lists by language. |
| `search.suggestions.enabled` | `true` | The live results (the endpoint answers 404 when off). |
| `search.suggestions.limit` | `5` | Live results listed (1–10). |
| `search.suggestions.per_minute`, `per_minute_global` | `60`, `600` | Live results' requests per visitor (IP) a minute, and for everyone together. |

The rest (`enabled`, `path`, `collections`, `per_page`, `per_minute`, `per_minute_global`) is in [Configuration](configuration.md#search).

## Words visitors read

Under `sunrice-cms::site.search.*` in English and Indonesian: override them in `lang/vendor/sunrice-cms/{locale}/site.php`, or add a language there.
