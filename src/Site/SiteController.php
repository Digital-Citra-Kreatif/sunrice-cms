<?php

declare(strict_types=1);

namespace Sunrice\Cms\Site;

use Illuminate\Contracts\Auth\Access\Authorizable;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Pagination\LengthAwarePaginator;
use Illuminate\View\ViewException;
use Sunrice\Admin\Panel;
use Sunrice\Cms\Fields\Field;
use Sunrice\Cms\Fields\HydrationContext;
use Sunrice\Cms\Fields\Types\Code;
use Sunrice\Cms\Models\Entry;
use Sunrice\Cms\Models\EntryTranslation;
use Sunrice\Cms\Models\Term;
use Sunrice\Cms\Models\TermTranslation;
use Sunrice\Cms\Query\EntryPaginator;
use Sunrice\Cms\Query\IdPage;
use Sunrice\Cms\Settings\SiteSettings;
use Sunrice\Cms\Support\Access;
use Sunrice\Cms\Support\AdminUrls;
use Sunrice\Cms\Support\Locales;
use Symfony\Component\HttpKernel\Exception\HttpExceptionInterface;

/**
 * Renders entries on the site: the fallback route (paths no app route
 * took) and signed previews of drafts.
 *
 * @internal
 */
final class SiteController
{
    public function show(Request $request, Site $site): Response|RedirectResponse
    {
        // What answers the address before any redirect (Site::served()).
        $served = $site->served($request->path());
        // Every language has its own prefix (the main one too, /en): a plain address goes to the main language's.
        if ($served?->kind === Served::UNPREFIXED) {
            [, $rest] = Locales::split($request->path());

            return SiteRedirect::to(self::withQuery(url(Locales::prefix(Locales::default()).($rest === '/' ? '' : $rest)), $request), 301);
        }
        // The search page (/search, /id/search) before any page at that address.
        if ($served?->kind === Served::SEARCH) {
            return app(SearchController::class)($request, app(Search::class), $served->locale);
        }
        // Listing pages first: their URLs are fixed, more specific than any {slug}.
        if ($served?->listing !== null) {
            return $this->renderListing($served->listing, $request);
        }
        // Taxonomies' index pages (/tags, /books/tags): fixed too.
        if ($served?->index !== null) {
            // An index page whose address a plugin claims (Cms::taxonomyUrlUsing()) is there.
            if (($claimed = self::claimedElsewhere(app(TaxonomyUrls::class)->claimed($served->index->taxonomy, null, $served->index->locale), $request)) !== null) {
                return SiteRedirect::to(self::withQuery($claimed, $request, self::OWN_QUERY), 301);
            }

            return $this->renderIndex($served->index);
        }
        // The address's language: another than the page's when it stands in for a translation (Site::fallback()).
        $locale = $served === null ? $site->locale($request->path()) : $served->locale;
        if ($served?->term !== null) {
            // A term page whose address a plugin claims (Cms::taxonomyUrlUsing()) is there.
            $claimed = app(TaxonomyUrls::class)->claimed($served->term->term->taxonomy, $served->term, $locale);
            if (($claimed = self::claimedElsewhere($claimed, $request)) !== null) {
                return SiteRedirect::to(self::withQuery($claimed, $request, self::OWN_QUERY), 301);
            }

            return $this->renderTerm($served->term, $locale);
        }
        $translation = $served?->entry;
        $path = '/'.trim($request->path(), '/');
        if ($translation !== null && $translation->locale !== $locale) {
            // The homepage in a language it isn't translated into is at /{locale}.
            if ($site->isHomepage($translation) && $path !== (Locales::prefix($locale) ?: '/')) {
                return SiteRedirect::to(self::withQuery(url(Locales::prefix($locale) ?: '/'), $request), 301);
            }
        } elseif ($translation !== null && ($own = $site->ownPath($translation)) !== null && ($at = $site->path($translation, $translation->slug)) !== $own
            && $path === $own) {
            // The homepage is at /: its own address goes there.
            return SiteRedirect::to(self::withQuery(url((string) $at), $request), 301);
        }
        if ($translation === null) {
            $redirect = $site->redirect($request->path());
            if ($redirect === null && ($own = $site->translatedAddress($request->path())) !== null) {
                // The main language's slug in a language the page has its own address in.
                return SiteRedirect::to(self::withQuery($own, $request), 301);
            }
            if ($redirect === null && ($moved = $site->movedAddress($request->path())) !== null) {
                // An address of a pattern the language had before (/id/books/halo, now /id/buku/halo).
                return SiteRedirect::to(self::withQuery($moved, $request), 301);
            }
            abort_if($redirect === null, 404);

            return SiteRedirect::to(self::withQuery($redirect->targetFor($request->path()), $request), $redirect->status);
        }

        // Editors signed in to the panel see the unpublished changes on the page itself.
        if ($translation->locale === $locale && self::seesDrafts($translation)) {
            if ($translation->hasUnpublishedChanges()) {
                $draft = $request->query->has('draft');

                return $this->withDraftBanner($this->render($translation, preview: $draft, draft: $draft), $translation, $draft);
            }
        }

        return $this->render($translation, preview: false, locale: $locale);
    }

    /** Signed in to the panel with cms.entries.view-drafts, and may see the entry's collection. */
    private static function seesDrafts(EntryTranslation $translation): bool
    {
        $user = auth(app(Panel::class)->getGuard())->user();

        return $user instanceof Authorizable && $user->can('cms.entries.view-drafts') && Access::entries($user, 'view', $translation->entry->collection);
    }

    /** The draft banner after <body>, whatever the template; and never kept by any cache. */
    private function withDraftBanner(Response $response, EntryTranslation $translation, bool $draft, bool $preview = false): Response
    {
        $live = $translation->isLive() ? $translation->url() : null;
        $banner = view('sunrice-cms::draft-banner', [
            'entry' => $translation,
            'draft' => $draft,
            'preview' => $preview,
            'liveUrl' => $live,
            'draftUrl' => $live === null ? null : $live.'?draft',
            'editUrl' => AdminUrls::entry($translation->entry, $translation->locale),
        ])->render();
        $content = (string) $response->getContent();
        $content = preg_match('/<body\b[^>]*>/i', $content) === 1
            ? (string) preg_replace_callback('/<body\b[^>]*>/i', fn (array $m): string => $m[0].$banner, $content, 1)
            : $banner.$content;
        $view = $response->getOriginalContent();
        $response->setContent($content);
        // Still the view the page was rendered from, for whoever inspects the response.
        $response->original = $view;
        $response->headers->set('Cache-Control', 'private, no-store');
        if ($draft) {
            $response->headers->set('X-Robots-Tag', 'noindex, nofollow');
        }

        return $response;
    }

    /** A draft as it would look, from the editor's signed, expiring link. */
    public function preview(EntryTranslation $translation): Response
    {
        abort_if($translation->entry->trashed() || $translation->entry->collection->trashed(), 404);

        // Not for search engines, nor for any cache: it's a draft, behind a link that expires. A ribbon says so.
        return $this->withDraftBanner($this->render($translation, preview: true), $translation, draft: true, preview: true)
            ->header('X-Robots-Tag', 'noindex, nofollow');
    }

    /** What the CMS's own term and index pages read from the query string: not carried to a page a plugin claims. */
    private const OWN_QUERY = ['page', 'draft'];

    /**
     * An address with the request's query string carried over
     * (?utm_source=…), but the parameters named.
     *
     * @param  list<string>  $without
     */
    private static function withQuery(string $url, Request $request, array $without = []): string
    {
        $query = $request->getQueryString();
        if ($without !== [] && $query !== null && $query !== '') {
            $kept = array_filter(explode('&', $query), function (string $pair) use ($without): bool {
                $name = urldecode(explode('=', $pair, 2)[0]);

                return ! in_array(explode('[', $name, 2)[0], $without, true);
            });
            $query = implode('&', $kept);
        }

        return $query === null || $query === '' ? $url : $url.(str_contains($url, '?') ? '&' : '?').$query;
    }

    /** A claimed address, when it's another page than the one asked for (its path differs). */
    private static function claimedElsewhere(?string $claimed, Request $request): ?string
    {
        if ($claimed === null) {
            return null;
        }
        $path = '/'.trim((string) parse_url($claimed, PHP_URL_PATH), '/');
        $host = parse_url($claimed, PHP_URL_HOST);

        return $path === '/'.trim($request->path(), '/') && ($host === null || $host === $request->getHost()) ? null : $claimed;
    }

    /** @param  string|null  $locale  the page's language: another than the translation's when it stands in for one */
    private function render(EntryTranslation $translation, bool $preview, ?string $locale = null, bool $draft = false): Response
    {
        $locale ??= $translation->locale;
        $fallback = $locale !== $translation->locale;
        app()->setLocale($locale);
        $collection = $translation->entry->collection;
        $view = (new TemplateLookup)->first(TemplateLookup::entry($collection, TemplateLookup::entrySlug($translation), $translation->entry->template), TemplateLookup::ENTRY);
        $page = (new Page(Page::ENTRY, $locale, $view, entry: $translation, collection: $collection, preview: $preview,
            home: app(Site::class)->isHomepage($translation), fallback: $fallback, draft: $draft))->share();

        return $this->hidden(response()->view($page->view, [
            // The page shown (as Cms::page() gives it to layouts and partials).
            'page' => $page,
            'entry' => $translation,
            'title' => $preview ? $translation->draft_title : $translation->title,
            // $entry->terms reads with it too: in a preview, the terms not published yet.
            'values' => $translation->hydrateWith(new HydrationContext($locale, $preview))->values(),
            // Rich text is cleaned when saved, so it's the only HTML a template may print as is.
            'richText' => array_values(array_map(fn (Field $field): string => $field->handle, array_filter($translation->entry->schema()->fields(), fn (Field $field): bool => $field->type === 'rich_text'))),
            // Code fields, shown as code (<x-sunrice-cms::code-block>), never as a paragraph of text.
            'code' => self::codeFields($translation->entry->schema()->fields()),
            'collection' => $collection,
            'locale' => $locale,
            'preview' => $preview,
            'draft' => $draft,
            // The main language's content, in a language it isn't translated into.
            'fallback' => $fallback,
            'contentLocale' => $translation->locale,
        ]));
    }

    /**
     * A term's page: its fields and the live entries with it, newest first;
     * on a collection's term page (/books/tags/featured), only that
     * collection's.
     */
    private function renderTerm(TermTranslation $translation, string $locale): Response
    {
        $fallback = $locale !== $translation->locale;
        app()->setLocale($locale);
        $term = $translation->term;
        $taxonomy = $term->taxonomy;
        $collection = $translation->scope;
        // Run when the template first uses $entries: those of the term and, in a hierarchy, of the terms under it.
        $entries = new LazyEntries(function () use ($term, $taxonomy, $locale, $collection): LengthAwarePaginator {
            $terms = [$term->id, ...($taxonomy->hierarchical ? $term->descendantIds() : [])];
            // Not what plugins hide from this visitor (Cms::hideEntriesUsing()).
            $entries = EntryPaginator::from(app(EntryVisibility::class)->apply(EntryTranslation::query()->live()->with(self::listed($locale))->shownIn($locale))
                ->when($collection !== null, fn ($q) => $q->where('collection_id', $collection?->id))
                ->whereHas('entry.terms', fn ($q) => $q->whereIn('sunrice_terms.id', $terms))
                ->orderByDesc('published_at')->orderByDesc('id')->paginate(10))->withQueryString();
            // Hydrated together: the first values() loads what all of them point at.
            (new HydrationContext($locale))->share($entries->getCollection());

            return $entries;
        });
        $view = (new TemplateLookup)->first(TemplateLookup::term($taxonomy, $collection, TemplateLookup::termSlug($translation), $term->template), TemplateLookup::TERM);
        $schema = $taxonomy->schema();
        $page = (new Page(Page::TERM, $locale, $view, collection: $collection, term: $translation, pageNumber: self::pageNumber(), fallback: $fallback))->share();

        return $this->hidden(self::renderView($page->view, [
            'page' => $page,
            'term' => $translation,
            'taxonomy' => $taxonomy,
            // The collection whose term page this is; null on the shared one.
            'collection' => $collection,
            'title' => $translation->title,
            'entries' => $entries,
            'values' => $translation->values(),
            'richText' => array_values(array_map(fn (Field $field): string => $field->handle, array_filter($schema->fields(), fn (Field $field): bool => $field->type === 'rich_text'))),
            'code' => self::codeFields($schema->fields()),
            'locale' => $locale,
            'fallback' => $fallback,
            'contentLocale' => $translation->locale,
        ]));
    }

    private function renderListing(Listing $listing, Request $request): Response
    {
        app()->setLocale($listing->locale);
        $collection = $listing->collection;
        // Run when the template first uses $entries.
        $entries = new LazyEntries(function () use ($collection, $listing): LengthAwarePaginator {
            // The page's ids first, then its rows (IdPage): a deep page doesn't sort every translation whole.
            // Not what plugins hide from this visitor (Cms::hideEntriesUsing()).
            $entries = EntryPaginator::from(IdPage::paginate(app(EntryVisibility::class)->apply(EntryTranslation::query()->live()->with(self::listed($listing->locale)))
                ->where('collection_id', $collection->id)->shownIn($listing->locale)
                ->when($collection->ordered,
                    fn ($q) => $q->orderBy(Entry::query()->select('sort_order')->whereColumn('sunrice_entries.id', 'sunrice_entry_translations.entry_id'))->orderBy('id'),
                    fn ($q) => $collection->dated ? $q->orderByDesc('published_at')->orderByDesc('id') : $q->orderBy('title')->orderBy('id')),
                max(1, min(100, $collection->per_page))))->withQueryString();
            // Hydrated together: the first values() loads what all of them point at.
            (new HydrationContext($listing->locale))->share($entries->getCollection());

            return $entries;
        });
        $schema = $collection->listingSchema();

        $view = (new TemplateLookup)->first(TemplateLookup::listing($collection), TemplateLookup::LISTING);
        $page = (new Page(Page::LISTING, $listing->locale, $view, collection: $collection, pageNumber: self::pageNumber()))->share();

        return $this->hidden(self::renderView($page->view, [
            'page' => $page,
            'collection' => $collection,
            'title' => $collection->titleIn($listing->locale),
            'entries' => $entries,
            'values' => $schema->hydrate($collection->listingData($listing->locale, $schema), new HydrationContext($listing->locale)),
            'richText' => array_values(array_map(fn (Field $field): string => $field->handle, array_filter($schema->fields(), fn (Field $field): bool => $field->type === 'rich_text'))),
            'code' => self::codeFields($schema->fields()),
            'locale' => $listing->locale,
            'url' => $collection->listingUrl($listing->locale),
        ]));
    }

    /**
     * A taxonomy's index page: its terms (out of the trash), in their
     * order, each with how many live entries it has in the language
     * (`entries_count`) and its page; a collection's lists only the terms
     * its entries have, counted there, linking to their pages in it when
     * it has term pages (Term::url() follows the page shown).
     */
    private function renderIndex(TaxonomyIndex $index): Response
    {
        $locale = $index->locale;
        app()->setLocale($locale);
        $taxonomy = $index->taxonomy;
        $collection = $index->collection;
        $taxonomy->load('listings');
        $terms = Term::query()->where('taxonomy_id', $taxonomy->id)->with('translations')->orderBy('sort_order')->orderBy('id')->get();
        // Counted all at once (one grouped query), not each term on its own.
        Term::countEntries($terms, $taxonomy->id, Term::liveIn($locale, $collection?->id));
        if ($collection !== null) {
            $terms = $terms->filter(fn (Term $term): bool => $term->entries_count > 0)->values();
        }
        // Their links need no queries of their own.
        foreach ($terms as $term) {
            $term->setRelation('taxonomy', $taxonomy);
            foreach ($term->translations as $translation) {
                $translation->setRelation('term', $term);
            }
        }
        $schema = $taxonomy->indexSchema();

        $view = (new TemplateLookup)->first(TemplateLookup::index($taxonomy, $collection), TemplateLookup::INDEX);
        $page = (new Page(Page::TAXONOMY, $locale, $view, collection: $collection, taxonomy: $taxonomy))->share();

        return $this->hidden(self::renderView($page->view, [
            'page' => $page,
            'taxonomy' => $taxonomy,
            // The collection whose index page this is; null on the shared one.
            'collection' => $collection,
            'title' => $taxonomy->titleIn($locale),
            'terms' => $terms,
            'values' => $schema->hydrate($taxonomy->indexData($locale, $collection, $schema), new HydrationContext($locale)),
            'richText' => array_values(array_map(fn (Field $field): string => $field->handle, array_filter($schema->fields(), fn (Field $field): bool => $field->type === 'rich_text'))),
            'code' => self::codeFields($schema->fields()),
            'locale' => $locale,
            'url' => $taxonomy->indexUrl($locale, $collection),
        ]));
    }

    /**
     * What a list's entries load with: in another language than the main
     * one, their other translations too (a main-language one standing in
     * links to its page at this language's address: Site::urlIn()).
     *
     * @return list<string>
     */
    public static function listed(string $locale): array
    {
        return $locale === Locales::default() ? ['entry.collection'] : ['entry.collection', 'entry.translations'];
    }

    /**
     * The page number asked for, read as Laravel's paginators read it, but
     * without asking them (the page cache keeps ?page= copies only of pages
     * whose entries were paginated).
     */
    /**
     * The code fields among these, as handle => language (Code::language(): plain when it names none).
     *
     * @param  list<Field>  $fields
     * @return array<string, string>
     */
    private static function codeFields(array $fields): array
    {
        $code = [];
        foreach ($fields as $field) {
            if ($field->type === 'code') {
                $code[$field->handle] = Code::language($field);
            }
        }

        return $code;
    }

    private static function pageNumber(): int
    {
        $page = filter_var(request()->query('page'), FILTER_VALIDATE_INT);

        return is_int($page) && $page >= 1 ? $page : 1;
    }

    /**
     * A page rendered now; a 404 from inside its template ($entries past
     * the last page) is a 404, not an error.
     *
     * @param  array<string, mixed>  $data
     */
    private static function renderView(string $view, array $data): Response
    {
        try {
            return response()->view($view, $data);
        } catch (ViewException $e) {
            throw $e->getPrevious() instanceof HttpExceptionInterface ? $e->getPrevious() : $e;
        }
    }

    /** The whole site hidden from search engines (Settings → Site): say so on every page too. */
    private function hidden(Response $response): Response
    {
        return app(SiteSettings::class)->hidden() ? $response->header('X-Robots-Tag', 'noindex, nofollow') : $response;
    }
}
