<?php

declare(strict_types=1);

namespace Sunrice\Cms\Http\Controllers;

use Illuminate\Contracts\Auth\Access\Authorizable;
use Illuminate\Contracts\Auth\Authenticatable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;
use Sunrice\Admin\Preferences\Preferences;
use Sunrice\Admin\Security\SecurityLog;
use Sunrice\Admin\Support\Csv;
use Sunrice\Cms\Actions\Entries\BulkEntries;
use Sunrice\Cms\Actions\Entries\ChangeBlueprint;
use Sunrice\Cms\Actions\Entries\DuplicateEntry;
use Sunrice\Cms\Actions\Entries\ForceDeleteEntry;
use Sunrice\Cms\Actions\Entries\MoveEntry;
use Sunrice\Cms\Actions\Entries\PutBackDraft;
use Sunrice\Cms\Actions\Entries\ReorderEntries;
use Sunrice\Cms\Actions\Entries\SaveEntrySettings;
use Sunrice\Cms\Admin\EntryList;
use Sunrice\Cms\Models\Collection;
use Sunrice\Cms\Models\Entry;
use Sunrice\Cms\Models\EntryTranslation;
use Sunrice\Cms\Support\Access;
use Sunrice\Cms\Support\AdminUrls;
use Symfony\Component\HttpFoundation\StreamedResponse;

/**
 * Entries beyond the editor: bulk actions and CSV export of a collection,
 * duplicating, permanently deleting, and undoing a revision restore.
 *
 * @internal
 */
final class EntryManageController
{
    public function bulk(Request $request, Collection $collection, BulkEntries $bulk): RedirectResponse
    {
        $request->validate(['action' => ['required', 'string'], 'ids' => ['required', 'array'], 'ids.*' => ['integer']]);
        $ids = [];
        foreach ((array) $request->input('ids') as $id) {
            $ids[] = is_numeric($id) ? (int) $id : 0;
        }
        $user = $request->user();
        $done = $bulk->handle($collection, $request->string('action')->toString(), $ids, $user instanceof Authorizable ? $user : null);
        $skipped = count($ids) - $done;

        $response = back()->with($done > 0 ? 'success' : 'error', match (true) {
            $done === 0 => 'Nothing was changed.',
            $request->input('action') === 'trash' && $skipped === 0 => $done === 1 ? '1 entry moved to the trash.' : __(':count entries moved to the trash.', ['count' => $done]),
            $skipped > 0 => __('Done for :done of :count entries; the others can\'t be (not allowed, or not ready to publish).', ['done' => $done, 'count' => count($ids)]),
            $done === 1 => 'Done for 1 entry.',
            default => __('Done for :count entries.', ['count' => $done]),
        });

        // Trashing can be undone from the toast: the same entries, restored.
        return $done > 0 && $request->input('action') === 'trash'
            ? $response->with('success_action', ['label' => 'Undo', 'url' => route('sunrice.admin.cms.collections.entries.bulk', $collection), 'data' => ['action' => 'restore', 'ids' => $ids]])
            : $response;
    }

    /**
     * The entries list as CSV, with its filters, search, sort and language
     * (not paged): the columns, and a column per top-level field. Logged:
     * it carries content out.
     */
    public function export(Request $request, Collection $collection, SecurityLog $security, Preferences $preferences): StreamedResponse
    {
        $user = $request->user();
        $security->record('exported', $user instanceof Model ? $user : null, null, ['note' => $collection->title.' entries (CSV)']);
        $list = new EntryList($collection, $request, $user instanceof Authenticatable ? $user : null, $preferences);

        return response()->streamDownload(function () use ($list): void {
            $out = fopen('php://output', 'w');
            if ($out === false) {
                return;
            }
            $list->export(fn (array $row) => Csv::write($out, $row));
            fclose($out);
        }, $collection->handle.'-entries-'.now()->format('Y-m-d').'.csv', ['Content-Type' => 'text/csv; charset=UTF-8']);
    }

    public function duplicate(Entry $entry, DuplicateEntry $duplicate): RedirectResponse
    {
        abort_if($entry->collection->trashed(), 404);
        $copy = $duplicate->handle($entry);

        return redirect()->to((string) AdminUrls::entry($copy))->with('success', 'Copied as a new draft.');
    }

    /** The parent, the template and the blueprint, in every language. */
    public function settings(Request $request, Entry $entry, SaveEntrySettings $save, ChangeBlueprint $blueprint): RedirectResponse
    {
        abort_if($entry->collection->trashed(), 404);
        // Every language's settings: for those who may edit the entry itself, not translators
        // (whose "locale" lets them past the route's check for their languages' text).
        abort_unless(Access::entries($request->user(), 'update', $entry->collection, $entry), 403);
        if ($request->has('blueprint')) {
            $handle = $request->input('blueprint');
            $blueprint->handle($entry, is_string($handle) ? $handle : null);
        }
        self::saveSettings($request, $entry, $save);

        return back()->with('success', 'Saved.');
    }

    /**
     * The request's parent_id, template and comments_closed, those given,
     * saved (also with the draft, EntryController::update()).
     *
     * @internal
     */
    public static function saveSettings(Request $request, Entry $entry, SaveEntrySettings $save): void
    {
        $input = $request->only(['parent_id', 'template', 'comments_closed']);
        // Every language's: translators (who reach the draft save through "locale") may not change them.
        if ($input !== [] && ! Access::entries($request->user(), 'update', $entry->collection, $entry)) {
            return;
        }
        // Picking a view is for the collection's editors (cms.entries.update), not authors of their own entries: theirs may only stay as it is.
        if (array_key_exists('template', $input) && ! Access::entries($request->user(), 'update', $entry->collection)) {
            $template = is_string($input['template']) ? trim($input['template']) : '';
            abort_unless(($template === '' ? null : $template) === $entry->template, 403);
            unset($input['template']);
        }
        if ($input !== []) {
            $save->handle($entry, $input);
        }
    }

    public function move(Request $request, Entry $entry, MoveEntry $move): RedirectResponse
    {
        // The order is every language's: not for translators.
        abort_unless(Access::entries($request->user(), 'update', $entry->collection, $entry), 403);
        // "direction" (up, down, top, bottom), or "position" among its siblings (from 1; past the last is the last).
        $request->validate(['position' => ['nullable', 'integer', 'min:1', 'max:1000000']]);
        $position = $request->input('position');
        $move->handle($entry, is_numeric($position) ? (int) $position : $request->string('direction')->toString());

        return back();
    }

    /** Entries of an ordered collection in the order dragged: "collection", "ids" and "parent_id". */
    public function reorder(Request $request, ReorderEntries $reorder): RedirectResponse
    {
        $handle = $request->input('collection');
        $collection = is_string($handle) ? Collection::query()->where('handle', $handle)->first() : null;
        abort_if($collection === null, 404);
        abort_unless(Access::entries($request->user(), 'update', $collection), 403);
        $parent = $request->input('parent_id');
        $reorder->handle($collection, (array) $request->input('ids', []), is_numeric($parent) ? (int) $parent : null);

        return back()->with('success', 'Order saved.');
    }

    /** Permanently; one used elsewhere only with "force" (the editor asks first). */
    public function forceDelete(Request $request, Entry $entry, ForceDeleteEntry $delete): RedirectResponse
    {
        $collection = $entry->collection->handle;
        $delete->handle($entry, $request->boolean('force'));

        return redirect()->route('sunrice.admin.cms.collections.entries.index', [$collection, 'status' => 'trashed'])->with('success', 'Permanently deleted.');
    }

    /** Puts back the draft a revision restore replaced, in this session. */
    public function undoRestore(Request $request, Entry $entry, string $locale, PutBackDraft $putBack): RedirectResponse
    {
        $translation = EntryController::translationOf($entry, $locale);
        $key = self::undoKey($translation);
        $draft = $request->session()->get($key);
        if (! is_array($draft) || ! is_string($draft['title'] ?? null) || ! is_string($draft['slug'] ?? null) || ! is_array($draft['data'] ?? null) || ! is_int($draft['version'] ?? null)) {
            return back()->with('error', 'There is no restore to undo.');
        }
        $version = $request->validate(['version' => ['nullable', 'integer', 'min:1']])['version'] ?? $draft['version'];
        if (! is_numeric($version) || (int) $version !== $draft['version']) {
            throw ValidationException::withMessages(['version' => __('Someone else saved this entry after you opened it. Reload to see their changes.')]);
        }
        // The entry's terms are every language's: only for those who may edit the whole entry (as saving).
        $snapshot = ['title' => $draft['title'], 'slug' => $draft['slug'], 'data' => $draft['data']];
        if (is_array($draft['terms'] ?? null) && is_string($draft['terms_version'] ?? null) && Access::entries($request->user(), 'update', $entry->collection, $entry)) {
            $snapshot['terms'] = array_values(array_filter($draft['terms'], is_int(...)));
            $snapshot['terms_version'] = $draft['terms_version'];
        }
        $putBack->handle($translation, $snapshot, $draft['version']);
        $request->session()->forget($key);

        return back()->with('success', 'Your previous draft is back.');
    }

    public static function undoKey(EntryTranslation $translation): string
    {
        return 'sunrice-cms.undo-restore.'.$translation->id;
    }
}
