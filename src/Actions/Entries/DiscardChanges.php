<?php

declare(strict_types=1);

namespace Sunrice\Cms\Actions\Entries;

use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;
use Sunrice\Admin\Activity\ActivityLog;
use Sunrice\Cms\Models\EntryTranslation;
use Sunrice\Cms\Support\MediaUsage;
use Sunrice\Cms\Support\References;

/**
 * Throws away a published translation's unpublished changes: the draft
 * shows its live title, slug, fields and SEO again. The translation's
 * own stored values of shared fields stay out of sight. The entry's
 * terms become its live ones (every language's: SaveEntryTerms),
 * unless `$withTerms` is false: for someone who may edit this language
 * only (a translator), who may not change the entry's terms. As
 * SaveDraft, with a version (the one the editor opened) it refuses to
 * discard over someone else's newer save. A translation never published
 * has no live version to go back to. Discarding the main translation's
 * changes, the other languages that were up to date with its live version
 * are again (EntryTranslation::isOutdated()): the changes they missed are gone.
 *
 * @api
 */
final class DiscardChanges
{
    public function __construct(private readonly ActivityLog $activity, private readonly SaveEntryTerms $terms) {}

    /** @throws ValidationException */
    public function handle(EntryTranslation $translation, int|string|null $version = null, bool $withTerms = true): EntryTranslation
    {
        if (! $translation->isPublished() || $translation->title === null || $translation->slug === null) {
            throw ValidationException::withMessages(['entry' => __('This entry has no published version to go back to.')]);
        }
        if (! $translation->hasUnpublishedChanges()) {
            return $translation;
        }
        $expected = $version ?? $translation->version;
        if (! is_int($expected) && ! ctype_digit($expected)) {
            throw ValidationException::withMessages(['version' => __('The version must be a number.')]);
        }
        DB::transaction(function () use ($translation, $expected, $withTerms): void {
            // Only if nobody saved in between: the version check and the write are one statement.
            $saved = EntryTranslation::query()->whereKey($translation->id)->where('version', (int) $expected)->update([
                'draft_title' => $translation->title,
                'draft_slug' => $translation->slug,
                'draft_data' => json_encode($translation->ownData($translation->data ?? []), JSON_THROW_ON_ERROR),
                'version' => (int) $expected + 1,
                'updated_at' => now(),
            ]);
            if ($saved === 0) {
                throw ValidationException::withMessages(['version' => __('Someone else saved this entry after you opened it. Reload to see their changes.')]);
            }
            if ($translation->live_version !== null && $translation->isMain()) {
                EntryTranslation::query()->where('entry_id', $translation->entry_id)->whereKeyNot($translation->id)
                    ->where('main_version', '>=', $translation->live_version)->update(['main_version' => (int) $expected + 1]);
            }
            if ($withTerms) {
                $this->terms->discard($translation->entry);
            }
        });
        $translation->refresh();
        // A query update fires no model events: keep the media library's and the references' "Used by" here.
        MediaUsage::entry($translation);
        References::entry($translation);
        $this->activity->record('discarded', 'entry', $translation->entry, $translation->title, ['locale' => $translation->locale, 'note' => 'discarded the unpublished changes']);

        return $translation;
    }
}
