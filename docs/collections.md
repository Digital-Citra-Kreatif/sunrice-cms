# Collections and entries

A **collection** is a kind of content: pages, articles, products. Its entries are filled in with the fields of its [blueprint](fields.md). An **entry** has one **translation** per language, each with its own title, slug, fields, draft and publish state.

## Collections

Manage them in the admin under **Structure → Collections** (permissions `cms.collections.view`, `.create`, `.update`, `.delete`) or with the actions below. A collection has:

| | |
| --- | --- |
| `handle` | Lowercase letters, digits and underscores, starting with a letter. It can be changed on the edit form (with a warning): roles keep their permissions for the collection (see [renaming](#renaming-a-handle)), but templates and code that name it need the new one. A deleted collection's handle stays taken. |
| `title` | The name editors see, and visitors in the main language. **Title in …** (`translations`, `{"id": {"title": "Properti"}}`) is what visitors read in each other language: the listing page's `$title` and SEO title, breadcrumbs (structured data) and menu links; `$collection->titleIn($locale)` gives it (else the title). |
| `blueprint` | A blueprint's handle, or none. Changing it keeps entries' data: values of fields the new blueprint lacks stay stored, out of sight, and come back with the field. A blueprint can't be deleted while a collection uses it, one in the trash included. |
| `blueprints` | More blueprints its entries may use instead of its own (**Other blueprints**); see [per-entry blueprints](#per-entry-blueprints). |
| `dated` | Entries show a date and list newest first. |
| `route` | The entries' URL, like `/blog/{slug}` or `/projects/{project}/{slug}`; none: no pages. `{handle}` in it is written as the collection's handle when it's saved (`/{handle}/{slug}` → `/blog/{slug}`; [the site](site.md#urls)), as in `listing_route` and each language's own. See [the site](site.md). **Entry URL in …** (`routes`) gives another language its own, like `/buku/{slug}` ([translated URLs](site.md#translated-urls)); `$collection->routeIn($locale)`. A new one that would put an entry at a listing or index page's address is refused ([listing pages](site.md#listing-pages)). |
| `template` | **Entry template**: the Blade view its entries render with, after an entry's own and its slug's file (`cms.collections.{handle}.{slug}`); none: `cms.collections.{handle}.show`, then `cms.collections.show`. See [templates](site.md#templates). |
| `listing_route` | The URL of a page listing the entries, like `/blog`; none: no listing page. See [the site](site.md#listing-pages). **Listing page URL in …** gives another language its own, like `/buku` (`routeIn($locale, 'listing_route')`). |
| `listing_template` | **Listing page template**: the Blade view its listing page renders with; none: `cms.collections.{handle}.index`, then `cms.collections.index`. Also set on the listing page editor (**Template**). |
| `listing_blueprint`, `per_page` | The listing page's own fields (an intro…; **Listing page blueprint** in the form, shown while it has a listing page, with **Create blueprint** / **Edit** links), edited from the entries list (**Listing page**, per language: its language switch marks the languages with texts of their own, prop `translated`), and how many entries it shows per page (10). `SaveListing` saves the fields (and the listing page's own SEO, `$seo`) per language and, given the `version` the editor opened (`CollectionListing::$version`), refuses a save over someone else's newer one. |
| `ordered` | **Manual order**: editors put entries in order in the list (**Reorder**, then drag, or a row's **⋯** → Move to top, bottom or position; a hierarchical collection shows its tree, and an entry moves among its siblings with its children), instead of by date or title. |
| `taxonomies` | **Taxonomies**: the taxonomies whose terms its entries have, chosen in the entry editor's **Taxonomies** card, each with **{taxonomy}: one term only** (one term at most, from a list). Stored on the attachment (`$collection->taxonomies()`, `CollectionTaxonomy`, with `single`); attaching never changes blueprints. The taxonomy's form attaches them too, and sets their term pages in the collection. In code: `AttachTaxonomies::handle($collection, [$taxonomyId => $single])` (`@api`, refusing a taxonomy whose term or index pages there would have a URL something else has). See [Taxonomies](taxonomies.md#giving-entries-terms). |
| `hierarchical` | Entries may have a **parent** entry, like pages under pages, for breadcrumbs and sub-menus. URLs stay flat: *Team* under *About* is still `/team`. |
| `seo_title_field`, `seo_description_field`, `seo_image_field` | Chosen in **Settings → SEO**, from the fields of its own blueprints: a text field for the SEO title, a text or textarea field for the description and a media field for the share image, used where an entry's SEO card is empty. See [SEO](site.md#seo). |

```php
use Sunrice\Cms\Actions\Collections\SaveCollection;

$articles = app(SaveCollection::class)->handle(['handle' => 'articles', 'title' => 'Articles', 'blueprint' => 'article', 'dated' => true]);
```

Deleting a collection (`DeleteCollection`) doesn't erase its entries: they leave the admin and the site. The list's **Trash** (`?status=trashed`) shows deleted collections with **Restore** and **Permanently delete** (with their entries); `sunrice:orphans --purge` deletes them all permanently. Either frees their handles ([leftovers](structure.md#leftovers)). To rename a field without losing its values, use `sunrice:rename-field` ([renaming a field](structure.md#renaming-a-field)).

### Pages and Posts to start with

A new site has no collections. `php artisan sunrice:install` offers two, one question each, and `php artisan sunrice:scaffold-collections` makes them at any time (`--pages` or `--posts` for one):

- **Pages** (`pages`, blueprint `page`: Intro, Image, Text): nested and ordered, at `/{slug}`.
- **Posts** (`posts`, blueprint `post`: Excerpt, Image, Text): dated, at `/blog/{slug}`, listed at `/blog` ten to a page, as `BlogPosting` in structured data, with [comments](comments.md) on (Pages have them off).

They are ordinary collections, made through the same actions as in the admin (with their [permissions](#collections)): change them freely. A collection whose handle is taken (one in the trash too) is skipped, and a `page` or `post` blueprint the site has is used as it is. The [Blog starter](../../starter-kit/docs/starters.md) uses the same handles, so installing it later adds its fields, listing page, topics and content to them.

### Per-entry blueprints

A collection may offer more than one blueprint: its own, plus those ticked under **Other blueprints** (`Collection::$blueprints`, a list of handles). An entry then picks one in its **Page settings** (the **Blueprint** select, shown only when there's a choice), for every language at once:

```php
use Sunrice\Cms\Actions\Entries\ChangeBlueprint;

app(ChangeBlueprint::class)->handle($entry, 'landing');   // null (or the collection's own) for the collection's
```

- `Entry::$blueprint` holds the choice (null: the collection's). A handle the collection no longer offers is ignored: the entry has the collection's fields again. `Entry::blueprintHandle()` says which one applies.
- **No value is moved or dropped.** Fields both blueprints have keep their values; the others stay stored, out of sight, and come back if the entry switches back.
- Every translation's version counts up, so an editor opened on the old fields can't save over the change (the editor reloads after the switch). The change is logged.
- Choosing needs the right to edit the entry itself (`cms.entries.update`, or `update-own` for one's own), not only `translate`.
- **`Entry::schema()`** is the entry's fields. Use it, not `$entry->collection->schema()`, for anything about one entry: the editor, validation, `values()`, shared fields, search text, references, media usage, term syncing, machine translation, duplicates and switching the main language all do. `Entry::usingBlueprint($handle)` is the entries a blueprint fills (theirs or their collection's), as `RenameFieldHandle` uses it; structure export and import carry a collection's `blueprints` and an entry's `blueprint`. `Collection::schemaFor($handle)` and `Collection::allSchemas()` (every blueprint it offers: field queries such as `whereField()` and sorting look through all of them) load each blueprint once. The entries list offers field columns from every blueprint offered, and the CSV export has a column per field of each; every entry fills its own.

## Editing entries

Editors write entries under **Content → Entries**: a list per collection (see [the entries list](#the-entries-list)) and the editor, with the blueprint's fields, the entry's status and its revisions. What each person may do follows their permissions:

| Permission | |
| --- | --- |
| `cms.entries.view` | See the lists and open entries. |
| `cms.entries.create` | Create and duplicate entries. |
| `cms.entries.update` | Save drafts and restore revisions. |
| `cms.entries.publish` | Publish (now or on a date) and unpublish, also several at once. |
| `cms.entries.delete` | Move entries to the trash, restore them and delete them permanently, also several at once. The trash (the list's and `cms_list_entries`') shows only to those who may delete: everyone's entries with this, their own with `delete-own`. |
| `cms.entries.export` | Download a collection's entries as CSV (with `view`). |
| `cms.entries.update-own`, `.delete-own` | The same, for entries they created, in collections they may view. |
| `cms.entries.translate` | Add other languages to entries and save their drafts (not the main one), in collections they may view, and translate what visitors read outside entries ([Content → Translations](#what-visitors-read-outside-entries)): to keep a translator to some collections, give them those collections' **View** (`cms.entries.{collection}.view`) instead of `cms.entries.view`. Not what every language shares: Page settings (parent, template, blueprint, comments) and the order of entries need `cms.entries.update` (or `update-own`). |
| `cms.homepage` | Make a live page the site's homepage from its editor (`SetHomepage`); Settings → Site (`cms.settings.site`) sets it too. |
| `cms.entries.view-drafts` | While signed in, see on the site that a live page has unpublished changes, and open them (`?draft`), in collections they may view. See [draft viewing](site.md#drafts-on-the-site). |

Each of the first six also comes for one collection: `cms.entries.blog.publish` publishes only in Blog. They're created with the collection (and deleted with it), renamed with its handle, and the role editor shows them under "Entries: Blog". The same goes for terms (`cms.terms.{taxonomy}.view`, `.create`, `.update`, `.delete`) and form submissions (`cms.submissions.{form}.view`, `.export`, `.delete`). People see only the collections, taxonomies and forms they may work in. `update-own` and `delete-own` have no per-collection version because they need none: they apply in the collections a person may view, so an author for the Journal alone is `cms.entries.journal.view`, `cms.entries.journal.create`, `cms.entries.update-own` and `cms.entries.delete-own` (the built-in `author` role has the global `view` and `create`: take those away and give the collection's instead). In code: `Sunrice\Cms\Support\Access::entries($user, 'publish', $collection, $entry, $locale)`.

### Renaming a handle

Scoped permissions are named after handles, so when a collection's, taxonomy's or form's handle changes on its edit form, its stored permissions are renamed in place (`cms.entries.blog.view` becomes `cms.entries.journal.view`, through `ScopedPermissions::renamed()` and the panel's `RenamePermissions`): every role and person keeps what they were given. A collection or taxonomy in the trash keeps its permissions and who has them, so restoring it gives the same access back; deleting it permanently removes them. Addresses are stored as they are (`/blog/{slug}`), so they don't change with the handle. Once the handle on an edit form differs from the saved one (collections, taxonomies, forms, global sets and menus), a warning under it says what Sunrice keeps in step (permissions, addresses, submissions, values, links) and what you update yourself (`HandleField::warning()`, through the panel's `warnWhenChanged()`): Blade views in a folder named after the handle (`resources/views/cms/collections/{handle}/` and `cms/taxonomies/{handle}/`, and a taxonomy's folder inside a collection's, `cms/collections/{collection}/{handle}/`), `Cms::entries('…')`, `whereTerm('…')`, `Cms::global('…')`, `Cms::menu('…')`, `<x-sunrice-cms::form handle="…" />` and forms posting to `/forms/{handle}`, the `collection-{handle}` and `taxonomy-{handle}` body classes, entries and terms fields limited to it, and structure exports made before (importing one creates the old handle again). A blueprint's handle warns the same way on its builder page: `RenameBlueprint` updates what uses it, code that names it is yours. `SaveCollection` still refuses a new handle; rename through the admin.

`sunrice:roles` creates `editor` (all content), `author` (writes entries and edits and trashes their own, publishes nothing, sees drafts on the site) and `translator` (writes the other languages): see [default roles](../../admin/docs/permissions.md#default-roles).

In the editor:

- **The live version and your changes.** A translation has a *live version* (the published title, slug, fields and SEO: what visitors see) and *your changes* (the saved draft, `draft_title`, `draft_slug`, `draft_data`, not published yet; `EntryTranslation::hasUnpublishedChanges()`). A status bar at the top of the editor says which applies: **Not published yet** ("Only people who can edit see it": never published), **Taken off the site** (published, then unpublished; its main button is **Publish again**, which keeps its date), **Scheduled** ("Goes live on …"), **Live** ("Visitors see exactly this") or **Live, with unpublished changes** ("Visitors still see the version published on … by …"), plus "You have unsaved edits" while the form has edits not saved. With unpublished changes it offers **View live page**, **Compare with live**, **Preview changes** and **Discard changes**; **Publish changes** stays the header's button. The words are the same everywhere: "live" and "unpublished changes", and "draft" only for an entry never published.
- **Changed markers**: fields (and the title, slug and SEO card) whose saved draft differs from the live version show a small **Changed** beside their label ("Different from the live version"). The editor gets `entry.live` (`publishedAt` and `by` of the live version, the latest revision's, and `changed`, the keys that differ: `title`, `slug`, field handles, `seo.title`…, compared as the revisions compare them) only while the translation is published with unpublished changes; otherwise it's null and nothing is loaded for it. `entry.everPublished` tells a translation taken off the site from one never published.
- **Compare with live** (`GET cms/entries/{entry}/translations/{locale}/compare-live`, `RevisionList::compareLive()`, behind `view`) shows "Your changes compared with the live version": the live version on the left ("Live (published … by …)"), your changes on the right ("Your changes (not published)"), the fields that differ in words (a group, repeater or flexible field differs by what it holds: neither the order its keys were saved in nor an emptied value that wasn't there before counts), the words removed struck through and those added highlighted; an empty value reads "(empty)". A revision's **Compare** names both sides the same way: "Version of … by …" beside "Live" or "Your changes (not published)".
- **Discard changes** (`POST cms/entries/{entry}/translations/{locale}/discard` with the editor's `version`, behind `update`) asks first, then puts the live version back into the draft. `DiscardChanges::handle($translation, $version)` restores the live title, slug and editable data (SEO included), keeps the translation's stored values for shared fields out of sight, increments the version (refusing, as `SaveDraft` does, when someone saved since `version`), and logs `discarded`. A translation never published, or taken off the site, has no live version to go back to (a validation error on `entry`).
- **Preview changes** opens the saved draft on the site with a banner, through a signed link that works for anyone for 30 minutes (`EntryController::PREVIEW_MINUTES`; `entry.previewUrl`, `entry.previewExpiresAt`); the ⋮ menu's **Share preview link…** shows the same link to copy and when it stops working. Unsaved edits aren't in it: save first.
- **Ctrl/Cmd+S** saves the draft, and leaving the page with unsaved changes asks first.
- **Page settings**: the parent (in hierarchical collections; never the entry itself or one below it, at most 10 deep counting the entries under it; also chosen when creating, `CreateEntry`'s `parent_id`), a Blade view for this entry alone and whether it takes comments (`SaveEntrySettings`), for every language, saved with the draft (the editor's `PUT` sends `parent_id`, `template` and `comments_closed` with the fields, all or nothing); and, when the collection offers more than one, its blueprint (`ChangeBlueprint`), changed on its own. Deleting an entry permanently moves its children up to its parent. The **Template** is a choice of the views that exist under the template prefixes (`templates.choices`, `TemplateHelp::choices()`: the app's Blade files under `resources/views/cms` and `resources/views/pages`, without `partials`, `layouts`, `components` and the like, the layout and `_` files), **Automatic** (empty) first, or any view name typed in ("No such file yet" when it has no file); under it, how names map to files, what Automatic uses, the file in use, and **How is it chosen?** with the files tried in order. A term's template (its Page settings) is the same field.
- **Taxonomies** (under Page settings, when the collection has taxonomies): the entry's terms, a picker per taxonomy attached to its collection (one term only where it says so, nested terms indented), every language's, whatever blueprint the entry has (or none); saved with the draft (`terms` by taxonomy handle) and published with it, so they count as changes (**Changed**, a row per taxonomy in **Compare with live**, back to the live ones with **Discard changes**). Only taxonomies whose terms the person may view are listed, all of them to those who may change the entry's terms (not translators). See [Taxonomies](taxonomies.md#giving-entries-terms).
- A new slug for an entry published before gets a quiet note under the field. While the entry is published (live or scheduled), publishing redirects the old address to the new one (a `301`, `PublishEntry`), and the note says so; once it's taken off the site nothing redirects, so the note says the old address will stop working (404) unless a redirect is added, with **Add a redirect** (Structure → Redirects) for those with `cms.redirects.create`. Never for a draft that was never published, the homepage (it stays at `/`) or a collection without pages. The editor gets the slug last published as `entry.publishedSlug` and the redirect form's address as `redirectsUrl`.
- **Duplicate** copies every language's draft as a new draft entry ("Hello (copy)", slug `hello-copy`), with the entry's terms (`draftTermIds()`) as terms not published yet: publishing the copy puts them on the site.
- Only one person edits an entry in a language at a time: others are told who's editing and can view it or take over (see [edit locks](../../admin/docs/locks.md)).
- When someone else saved since you opened the page, saving says so: **Load theirs**, or **Save mine anyway** over their version.
- Group fields, **Search and sharing** and the sidebar's cards (status, page settings, comments, revisions) fold away; each remembers being open or closed in the browser, and opens by itself when a field inside has an error.
- Repeater rows, flexible blocks and an entries field's chosen entries are dragged into order by their handle (or with the keyboard: focus the handle, space, arrows, space).
- **Comments** (when the collection takes comments and the person has `cms.comments.view`): the counts by status and the latest five, with **Approve**, **Spam** and **Reply** for those with `cms.comments.moderate`, and a link to the [comments page](comments.md) showing only this entry's (`?entry=`).
- The revisions and comments load just after the page shows (Inertia's deferred props), and a terms field's or the Taxonomies card's terms load when they show (`cms/terms/picker`), so a large entry opens fast.

Plugins can use `Panel::share('cmsEditor', $resolve)` to adapt the editor for their collections. On entry editor requests, return an `entry` object with `create`, `save`, and `organization` labels and a `pickers` map keyed by taxonomy handle, with `select` and `search` text for each picker. On term edit requests, return a `term` list of cards with `title`, optional `description`, and an `items` list. Each item has a `label`, optional `detail`, and optional authorized admin `href`. Return an empty array on other pages. Resolve these values for the requesting user and keep the normal editor permissions in place.

**Reordering** in code: `ReorderEntries::handle($collection, $ids, $parentId)` puts one level of an ordered collection's entries (those under `$parentId` in a hierarchical one, null for the top level; else all of them) in the order given, the rest of the level after them as they were; the level is numbered again in one transaction, and the change is logged (`reordered`) and clears the site's cache. It returns whether the order changed: given the order the level already has, nothing is written or logged. Its route is `POST cms/entries/reorder` (`collection`, `ids`, `parent_id`), behind `cms.entries.update` for that collection. The level's `sort_order` is written with an `UPDATE … CASE` statement per 300 entries, not one per entry.

`MoveEntry::handle($entry, $to)` moves one entry among its siblings: `$to` is `'up'`, `'down'`, `'top'`, `'bottom'`, or a position from 1 (past the last is the last; below 1 is refused). Positions count the entries editors see: trashed ones keep their places and the others move around them. It returns whether the entry moved, and logs `reordered` with a note ("moved up", "moved to the top", "moved to position 50"). Its route is `POST cms/entries/{entry}/move` with `direction` or `position`, behind `cms.entries.update` (or `update-own` for one's own entry).

**Reorder** in the list loads the collection's whole order, every page's entries, as the optional Inertia prop `order` (`router.reload({ only: ['order'] })`, `EntryList::fullOrder()`): each entry's `id`, `title` (in the list's language), `status` and `parentId`, in one query with only those columns, outside the trash. It's offered whenever the list is in the collection's own order (`manualOrder`: no search, filters, column sort or trash) and the user may reorder (`cms.entries.update`), whatever the number of pages; otherwise `order` is null. Above `EntryList::ORDER_LIMIT` (1,000) entries, `order.entries` is null and the list says so: each row's arrows and **⋯** menu (Move to top, Move to bottom, Move to position…, through `MoveEntry`) stay. In Reorder, each row's **⋯** menu moves it client-side and saves the level through `ReorderEntries`. The reorder rows show the status, not **Changes pending** (that would read every entry's content).

Media fields use the media library's picker, which needs `sunrice.media.view` (and `.upload` to upload from it).

Rich text fields have a formatting toolbar: headings, bold, italic, underline, strikethrough, code, lists, quotes, dividers, links (web addresses, paths on the site, mailto: and tel:; others are refused) and images from the media library, which keep their library id. The server cleans the HTML again when saving.

### Links from plugins

A plugin with a screen of its own about an entry (a page designer, a product's sales) adds it to the ⋮ menu of the entry's page with `Cms::entryLinksUsing()` (`Sunrice\Cms\Content`, `@api`), in its plugin's `boot()`. The hook gets the entry in the language being edited (an `EntryTranslation`) and who is looking, and returns the links that person may follow, each a `label` and an `href`: a path or an `http(s)://` address, anything else is left out. The page the link opens checks permissions itself, as every route does.

```php
public function boot(Panel $panel): void
{
    Cms::entryLinksUsing(fn (EntryTranslation $entry, Authorizable $user): array => $user->can('shop.products.view')
        ? [['label' => 'Sales', 'href' => route('sunrice.admin.shop.sales', ['entry' => $entry->entry_id])]]
        : []);
}
```

### Editor cards

A plugin adds a card of its own to the sidebar of the entry editor, the term editor or both with `Cms::editorCard()` (`Sunrice\Cms\Editor\EditorCard`, `@api`), in its plugin's `register()` or `boot()`: settings about an entry or a term that the plugin keeps (who may see it, what a shop sells it for), not its content. The card is a form of the panel's [form fields](../../admin/docs/resources.md#forms) (no JavaScript of the plugin's), drawn as Settings forms are, with its own **Save**: it saves at once, apart from the draft, and works while the editor has unsaved changes.

```php
use Sunrice\Admin\Resources\Forms\{CheckboxList, Form, Toggle};
use Sunrice\Cms\Content as Cms;
use Sunrice\Cms\Editor\EditorCard;

Cms::editorCard(EditorCard::make('access', 'Access')
    ->description('Who may open this page.')
    ->entries(fn (Collection $collection): bool => $collection->handle !== 'legal')   // every collection without the closure
    ->terms()                                                                          // and every taxonomy's terms
    ->form(fn (Entry|Term $record, Form $form): Form => $form->schema([
        Toggle::make('restricted')->label('Members only'),
        CheckboxList::make('roles')->label('Roles')->options(fn (): array => Roles::names()),
    ]))
    ->load(fn (Entry|Term $record): array => AccessRule::for($record)?->only(['restricted', 'roles']) ?? [])
    ->save(fn (Entry|Term $record, array $values, Authorizable $user) => AccessRule::put($record, $values))
    ->can(fn (Authorizable $user, Entry|Term $record): bool => $user->can('members.access.update')));
```

- It shows on an entry's or a term's editor (not while creating one, nor in the trash) to those who may update it there, and whom `can()` allows; the same checks guard its save (`PUT /admin/cms/entries/{entry}/cards/{key}`, `.../terms/{term}/cards/{key}`).
- `load()` gives the values the form starts from; a field without one shows its `->default()`.
- The input is checked with the fields' rules (as resource and Settings forms check theirs) before `save()` gets every field's value: a switch left off is `false`, a checkbox list with nothing ticked `[]`. Errors show under the card's fields.
- Keys are lowercase letters, numbers and dashes, and unique: a second card with the same key throws.
- Keep the values in the plugin's own table (by `entry_id` or `term_id`), and clear what depends on them yourself (`SiteCache::changed()` for pages).

## The entries list

Each collection's list (`EntryController::index`, built by `Sunrice\Cms\Admin\EntryList`) shows the entries of one language, 25 to a page, and keeps everything it shows in the address, so a list can be bookmarked or shared:

| Parameter | |
| --- | --- |
| `search` | Titles and slugs containing the text (any case); `#12` finds the entry with id 12. |
| `status` | `draft`, `published` (**Live**), `scheduled` (published with a date to come) or `trashed` (the trash). None: everything but the trash. A live or scheduled entry whose draft differs shows **Changes pending** beside its status (each row's `changes`, compared from the row as loaded: no query per row); so do the entries picker, and the dashboard's recent edits say "Live · Changes pending" or "Scheduled · Changes pending", in the same amber. |
| `author` | Entries a user created (the filter offers everyone who wrote in the collection). |
| `terms[topics]` | Entries with that term (id) of a taxonomy attached to the collection, one per taxonomy (their live terms). |
| `locale` | The language listed (its titles, slugs and statuses); the main one by default. Entries without that language aren't listed. |
| `sort` | `title`, `slug`, `status`, `published_at`, `updated_at`, `created_at`, `author` or `field.{handle}`, with `-` first for descending. None: the collection's order (manual, newest first when dated, else by title). |
| `per_page` | 10, 25, 50 or 100. |

The terms filter offers the taxonomies attached to the collection (on its form or the taxonomy's), whose terms its entries get in the editor's Taxonomies card, and reads their live terms ([Taxonomies](taxonomies.md#giving-entries-terms)); a terms field in its blueprints doesn't count.

Besides the title, the **Columns** menu shows the slug, the status (with a badge per other language), the author, the dates, and **field columns**: the blueprint's top-level text, textarea, number, date, select, toggle and entries fields (custom fields built on them too), shown as short text (select labels, Yes/No, linked entries' titles). Field columns sort by the draft's value (shared fields: the main language's), numbers and dates as such, entries without a value last either way; entries fields and multiple selects don't sort. The chosen columns and page size are kept per person ([preferences](../../admin/docs/preferences.md), key `table.cms.entries.{collection}`); a `per_page` in the address wins.

The header's **⋮** menu (after **New entry**; `links` from `EntryList::links()`, with **Export CSV**) links to what an editor tends to need next, where they may go: the listing page (edit and view), the collection's taxonomies' terms (`cms.terms.*`), the collection's settings (`cms.collections.update`) and **Edit blueprint** (`cms.blueprints.update`; with several blueprints, one each: "Edit blueprint: Property"). The entry editor's ⋮ menu has **Edit blueprint** too, for the entry's own blueprint (`blueprintUrl`); see [Fields, blueprints and fieldsets](fields.md) for every place that links to a blueprint. In a collection with manual order, Move up and Move down appear while the list is in that order, unfiltered, with a **⋯** menu beside them (Move to top, Move to bottom, Move to position…); they move an entry among the entries at its level (in a hierarchical collection its children go with it), write that level's order in a statement per 300 entries (`MoveEntry`) and clear the site's cache. When a search, filter or sort hides them (and Reorder), the list says to clear it.

Tick entries to publish, unpublish or trash them together (in the trash: restore or permanently delete); entries one may not act on, or that can't be published as they are, are skipped and counted. **Export CSV** (`cms.entries.export`) downloads the list as it is filtered, searched, sorted and in its language (every page): the ID, title, slug, status, publish date, URL, last change and author, and a column per top-level field of every blueprint the collection offers (as editors read them: links as their address, an entry link's as the site has it in the list's language; terms and linked entries by title, in the list's language or else the main one; rich text as plain text with a line per paragraph, heading or list item; groups as "Label: value; Label: value", and repeater rows and flexible blocks one per line in the cell, rows or blocks hidden from the site marked "(hidden)", without Sunrice's own keys such as `_id`; a field whose label is a column's or another field's is headed "Label (field)"; each entry fills its own blueprint's); it's an `exported` security event.

## Languages

The languages content is written in are set in **Settings → Languages** (`Sunrice\Cms\Settings\LocaleSettings`, permission `cms.settings.locales`): a row per language, its code and its name, the main one first (with **Add a language**, which suggests common ones, and arrows to reorder). They're kept as lines, so in code and over the AI tools it's the same text:

```
en: English
id: Bahasa Indonesia | indonesia
```

The part after `|` is the language's **address**, what its pages' addresses start with: left out, the main language is at the plain addresses (`/about`) and the others under their code (`/id/tentang`). Any of them can have its own, the main one too (`en: English | en` puts it at `/en/about`); each must be different. When every language has one, a plain address (`/about`) redirects to the main language's (`/en/about`). Without Settings, config `sunrice-cms.locale_prefixes` sets them. In code: `Locales::prefix('id')` (`/indonesia`), `Locales::segments()` and `Locales::split($path)`.

Until they're saved there, `config/sunrice-cms.php` decides: `locales` (or `SUNRICE_LOCALES=id,en`), the first being the main one, and `locale_names` (`['id' => 'Bahasa Indonesia']`; others are named in English when PHP's intl extension is installed, else by their code). Without either, it's the app's locale. The main language's addresses are plain (`/about`), the others' start with their code (`/id/about`).

Codes are as Laravel's `app.locale` uses them (`en`, `id`, `pt_BR`). The settings refuse an empty list, codes listed twice, and changing or dropping the main language while content is written in it: [switch it](#switching-the-main-language) instead. Dropping another language hides its content without deleting it.

```php
use Sunrice\Cms\Support\Locales;

Locales::all();        // ['en', 'id']
Locales::default();    // 'en', the main one
Locales::names();      // ['en' => 'English', 'id' => 'Bahasa Indonesia']
Locales::name('id');   // 'Bahasa Indonesia'
Locales::prefix('id'); // '/id' ('' for the main one)
Locales::current();    // the page's language
```

The editors' language tabs and the entries list name each language as set.

Each language of an entry is a translation of its own: its own title, slug, draft, status, publish date and revisions. With more than one language, the editor shows a bar of them:

- **Adding a language** (`cms.entries.create`, or editing the entry in that language: `cms.entries.translate`, `update`, `update-own`; `Access::entries($user, 'add-translation', $collection, $entry, $locale)`; or `CreateTranslation`) makes a draft copied from the main translation, to translate and publish on its own.
- **Removing one** (`cms.entries.delete`, or `DeleteTranslation`) deletes that translation and its revisions. The main translation can't be removed: trash the entry instead.
- **Outdated** shows on a language (in the bar, in the list's language badges, and to AI tools as `outdated` and `outdated_languages`) when the main translation changed after it was translated: each translation keeps the main one's `version` from when it was created, saved or published (`main_version`), and `$translation->isOutdated()` compares. Saving or publishing the translation clears it.

Fields are **translated** or **shared**. A field's *Translatable* switch in the blueprint decides; it starts as the type's default (`translatableByDefault()`, stored as `translatable: null`, and only a different choice is stored as `true` or `false`): text fields (text, textarea, rich text, links, groups, repeaters, flexible) are translated and the others (numbers, toggles, selects, dates, media) shared. Shared fields belong to the main translation: other languages show its values, read-only, and templates get them from it (`$translation->values()`). A price changed in the main language is the price in every language. Other languages store only their translated fields (`CreateTranslation` and `SaveDraft` leave the shared ones out, and ignore what's sent for them; `$translation->ownData()`), and `$translation->completeData()` gives the stored fields with the main translation's shared ones, live or in the draft, which site search text and revisions follow.

A field switched from translated to shared keeps what the other languages stored for it, out of sight: `ownData()` carries a language's own stored values of shared fields over (from its draft, or the `$stored` it's given; `Schema::withoutShared($data, $main, $stored)`), so saving, publishing, discarding changes, restoring a revision, machine translation and switching the main language keep them, row by row too. They never show while the field is shared: the site, search text, the editor, the entries export, its **Changed** markers and comparisons (`$translation->shownData()` leaves them out; `hasUnpublishedChanges()` too), revisions' summaries and AI tools read the main language's value, and machine translation never sends shared fields. Switched back to translated, each language shows its own value again, draft and live. They're in the stored data a [structure export](structure.md) writes, but an import saves through `SaveDraft`, which ignores them. A language that never had a value for a field (one that was always shared) stores nothing for it. One exception: while the main language has no live version, another language's live page shows what it stores.

Shared fields inside a translated group, repeater or flexible block are shared too, row by row: another language's rows and blocks have their own text, and take the shared values (a dish's price, a quote's rating) from the main language's row or block with the same id (`_id` for rows, `id` for blocks; a group's by its handle). The editor shows them read-only with the main language's values. A row or block only that language has (added after it was copied) keeps its own; the editor shows its shared fields read-only too, so they aren't required there (`Schema::translationRules()`: in another language than the main one, shared fields inside groups, rows and blocks are checked against their other rules but never required, at any depth). `Schema::withShared($data, $main)` and `withoutShared()` do the matching; `completeData()` and `ownData()` use them, and `Schema::toAdminShared()` gives the editor's field definitions with those fields marked `shared`. Globals, listing pages, taxonomy index pages and term pages follow the same rules: their other languages show the shared values inside groups, rows and blocks read-only, needn't send them when saving (a required one included), and store and render the main language's.

### What visitors read outside entries

**Content → Translations** (`/admin/cms/translations`, routes `sunrice.admin.cms.translations.edit` and `.update`, behind `cms.entries.translate`; listed when the site has more than one language; on a site in one language the address sends those with `cms.settings.locales` to Settings → Languages, and others to the dashboard, with a message) lets translators translate the rest of what visitors read, without Structure or Settings rights: the site's description (Settings → Site), the titles of collections with a listing page and of taxonomies with term pages (the others' titles never show to visitors; same-titled ones are told apart by handle), each form's thank-you message and its fields' labels, instructions and option labels (fields included from a fieldset are left out: they belong to the fieldset), and menus' link labels. Texts with nothing in the main language are left out. A sticky bar has the language picker, a count of the texts translated into that language, an **Only untranslated** filter and Save; each row labels the box with the main language's text, says where it shows, and links to the page with **View** when there is one; an empty box forgets the translation, so the main language's text shows. Only those texts change, never the main language's or anything structural. In code, `Sunrice\Cms\Actions\Translations\SaveVisitorTranslations` (`@api`) saves them by key (`collection|{id}|title`, `field|{blueprint id}|{path}|label`, `menu|{item id}|label` …), logging `translated`.

## Switching the main language

Once there's content, the main language is changed from Settings → Languages (the **Main language** card's buttons, `POST admin/cms/languages/{locale}/main`, `sunrice.admin.cms.languages.main`, behind `cms.settings.locales`; it refuses while entries or terms lack the new language) or with a command, which can also copy what's missing; either moves what's stored so nothing is lost:

```bash
php artisan sunrice:switch-main-language id --dry-run       # what would change
php artisan sunrice:switch-main-language id --copy-missing  # back up the database first
```

- **Entries** (live and draft), **terms**, **globals** and **listing pages**: the shared values move from the old main language to the new one, which holds them from then on (in rows and blocks too); the old main language keeps only its text, and every language shows what it showed before.
- Entries and terms without a translation in the new main language stop the switch, unless `--copy-missing`, which gives them a copy of the old main language's (published as it was).
- **Menu labels** the new main language left empty take the old one's.
- **URL patterns** a collection or taxonomy has of its own in the new main language become its main ones, and the old main ones the old main language's own ([translated URLs](site.md#translated-urls)).
- **Addresses**: the new main language's lose their prefix (`/id/about` → `/about`, and `/id/…` redirects there) and the old one's get it (`/about` → `/en/about`). Redirects are rewritten to match, and the old main language's pages and terms redirect (301) from their old addresses, where the new main language has no page of its own, without chains.
- **Settings → Languages** lists the new main language first. The command reports what it moved.

In code: `Sunrice\Cms\Actions\Settings\SwitchMainLanguage`, `report($to)` (counts, changing nothing) and `handle($to, copyMissing: true)`, which throws a `ValidationException` for a language that isn't a content language or is the main one already, or for content left without it.

## Drafts and publishing

Editors work on the **draft**; the site shows the **live** version, which only changes on publish.

```php
use Sunrice\Cms\Actions\Entries\{CreateEntry, SaveDraft, PublishEntry, UnpublishEntry};

$translation = app(CreateEntry::class)->handle($articles, ['title' => 'Hello world', 'data' => ['intro' => 'Hi']]);
app(SaveDraft::class)->handle($translation, ['data' => ['intro' => 'Hello'], 'version' => $translation->version]);
app(PublishEntry::class)->handle($translation);                      // live now
app(PublishEntry::class)->handle($translation, now()->addWeek());   // live from next week
app(UnpublishEntry::class)->handle($translation);
```

- `CreateEntry` takes `title`, `slug`, `data`, `locale` (the main language when left out), `blueprint` (one the collection offers, whose fields `data` then has; the collection's own when left out) and `parent_id` (in a hierarchical collection), makes a draft and records the signed-in user as the author. Fields left out get their defaults.
- `SaveDraft` takes any of `title`, `slug`, `data` and `version`; fields left out of `data` keep their values. Pass the `version` the editor opened: if someone saved since, the save is refused instead of overwriting their work.
- Both validate the title, the slug and the blueprint's fields, and ignore handles the blueprint doesn't have. The slug check and the write run in one transaction (`EntryInput::write()`), locking the translations the check looks at where the database can; a slug another save took in between is refused with a validation error on `slug`, never a database error.
- `PublishEntry` checks the draft again (the blueprint may have changed), copies it to the live version, counts the `version` up (an editor opened before the publish can't save over it unknowingly) and keeps a revision. The entry is live from its date: the date you pass, which may be in the future; else the original date when published again (now, for one that was scheduled for later and unpublished); else, for another language first published, the main translation's date when that's published (a translated article keeps the article's date); else now.
- `UnpublishEntry` takes it off the site; publishing again keeps its date.
- In the editor, the Status card's **Publish date** sets and changes the date (of a dated collection's entries too): it publishes what's in the editor with the date chosen (the editor's `PUT` with `publish` and `published_at`, as **Publish on a date…**), so a past date back-dates the entry and a date to come schedules it, taking a live entry off the site until then.
- `RequestReview` is **Submit for review** in the editor, offered to those who may edit an entry but not publish it (the default `author` role): it records when and by whom on the translation (`review_requested_at`, `review_requested_by`), emails everyone who may publish in the collection (`cms.entries.publish` or `cms.entries.{collection}.publish`; not the requester), logs `review requested`, and refuses an entry in the trash or one whose draft the site already shows. The editor shows **Waiting for review**, and the dashboard's `cms.review` widget lists the waiting drafts to those who may publish them. Publishing clears the request (route `POST admin/cms/entries/{entry}/review`, `sunrice.admin.cms.entries.review`, behind `update`).
- `WithdrawReview` is **Withdraw the request**: only the user who sent it may take it back (logged as `review withdrawn`; route `POST admin/cms/entries/{entry}/review/withdraw`, `sunrice.admin.cms.entries.review.withdraw`, behind `update`).
- `SendBackReview` is **Send back…**, for those who may publish the entry: it clears the request without publishing, logs `review sent back`, and emails the requester the reviewer's optional note (up to 2,000 characters; route `POST admin/cms/entries/{entry}/review/send-back`, `sunrice.admin.cms.entries.review.send-back`, behind `publish`). The draft stays as it is.
- Each fires an event (`EntryPublished`, `EntryUnpublished`, `EntryTrashed`, `EntryRestored`, `EntryDeleted`), and saving, publishing and deleting fire one before too (`EntrySaving`, `EntryPublishing`, `EntryDeleting`), which can change what is saved or refuse it; one published for a later date is announced again when its time comes. See [Events and hooks](events.md).

| On the translation | |
| --- | --- |
| `title`, `slug`, `data` | The live version; null until first published. |
| `draft_title`, `draft_slug`, `draft_data` | The draft. |
| `status` | `draft` or `published`. |
| `published_at` | When it is (or goes) live. |
| `isPublished()`, `isLive()` | Published; published with its date reached. |
| `hasUnpublishedChanges()` | The draft differs from the live version. |
| `values($context)` | The fields as templates get them (see [fields](fields.md#using-fields-in-code)); the draft's for a preview context. |

`EntryTranslation::query()->live()` finds translations that are published, past their date, and whose entry and collection aren't deleted; `->notTrashed()` only the last part (drafts too, as a preview lists them). Both check the collection on the translation's own `collection_id`, so add your own `whereIn('collection_id', [...])` with ids rather than a subquery on the collections: MySQL joins a subquery's collections with every row and sorts them whole.

## Slugs

A slug is lowercase letters, digits and dashes. Left empty, it's made from the title (`hello-world`, then `hello-world-2`). Slugs are unique per collection and language, counting drafts and trashed entries, so restoring an entry never clashes.

## Revisions

Every publish keeps a `Revision` (title, slug, fields and who published it); the latest 50 per translation are kept (`revisions.keep`). `RestoreRevision` loads one into the draft, to publish when ready. If another entry took its slug since, the draft keeps its current slug. In the editor, **Undo the restore** puts the replaced draft back until someone saves a newer draft or the session ends (`PutBackDraft`). Both actions accept an optional `version` and refuse to replace a newer draft. The editor sends its loaded version. A restore that replaces shared taxonomy choices also checks the choices loaded by the editor. If the restore changes those choices, undo checks that they still match what the restore left. A text-only undo leaves the current choices in place. The **Revisions** card shows the latest 20, each with who published it and the fields it changed from the one before, and **Compare** shows where a revision and the saved draft differ, field by field as text (`GET cms/revisions/{revision}/compare`, `sunrice.admin.cms.entries.revisions.compare`, for those who may view the entry).

## Trash

`TrashEntry` takes an entry, in all its languages, off the site and out of lists; `RestoreEntry` brings it back as it was. `ForceDeleteEntry` deletes a trashed entry permanently, with its languages, revisions and terms; one that other content points at is refused unless `force` is passed (see [references](structure.md#references)). `DuplicateEntry` and `BulkEntries` are the list's and editor's other actions.

## References

Every save records which entries and terms an entry's fields point at, and the editor's sidebar lists what points at this one under **Used by**; trashing a used entry says where it's used, and `ForceDeleteEntry` refuses it unless `force` is passed. See [references](structure.md#references).

Every action is written to the [activity log](../../admin/docs/activity.md): created, duplicated, updated (with the fields that changed), published, unpublished, reverted, trashed, restored and deleted.

## In the sidebar

Each collection is listed under **Content** and each taxonomy under **Taxonomies**. A plugin that lists
some of them in a group of its own (a shop's products and product categories under **Shop**) keeps
them out of those two groups, so each shows once, with `Sunrice\Cms\Admin\ContentNavigation` (`@api`)
in its `register()`:

```php
app(ContentNavigation::class)->listElsewhere(
    collections: fn () => ['products'],
    taxonomies: fn () => ['product_categories', 'brands'],
);
```

The closures run when the sidebar is built, so the handles may come from settings. Only the sidebar
changes: the pages, permissions and Structure entries stay as they are, and the plugin's own items
should link to the same pages (`cms/collections/{handle}/entries`, `cms/taxonomies/{handle}/terms`).

## The dashboard

The CMS adds these widgets to the panel's [dashboard](../../admin/docs/panel.md#dashboard-widgets), each showing only what the user may see (per collection and per form, as `Support\Access` decides):

| Widget | Shows | Who sees it |
| --- | --- | --- |
| `cms.seo.noindex` (a [notice](../../admin/docs/panel.md#notices), above the tiles) | A warning when the site asks search engines not to index it: always when Settings → SEO's *Hide the whole site from search engines* is on, with a link there; when only `SUNRICE_NOINDEX` (config `sunrice-cms.seo.noindex`) is, only where `APP_ENV` is `production`, saying it comes from the `.env` file (on staging that's what it's for). | `cms.settings.site`, as the SEO settings page. |
| `cms.collections` (Content) | Each collection's entries in the main language: live, drafts and scheduled, linking to its list. | Users who may view some collection's entries. |
| `cms.setup` (Getting the site ready) | What's left to set up a new site: the first entries, the homepage, menus without links; gone once done. | `cms.settings.site` |
| `cms.review` (Waiting for review) | Drafts sent for review (**Submit for review**), oldest first, with who sent them and how many wait. | Users who may publish in some collection; each sees the collections they may publish in. |
| `cms.recent-edits` (Recently edited entries) | The last eight entry translations edited, any language, with their status. | Users who may view some collection's entries. |
| `cms.comments` (Comments waiting) | How many comments wait for moderation, and the latest five. | `cms.comments.view` |
| `cms.scheduled` (Coming up) | The next eight entries scheduled to go live. | Users who may view some collection's entries. |
| `cms.submissions` (Latest submissions) | The last eight submissions of the forms the user may read, each summed up by its first text field. | `cms.submissions.view`, or a form's own. |

The notice reads the site settings and config only, with the page. Each of the others reads its data in one query (the comments widget a second one for signed-in commenters' names, the review widget a count and the requesters' names), after the page has painted. Entries in the trash and deleted collections are left out.
