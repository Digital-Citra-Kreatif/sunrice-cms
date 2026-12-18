<?php

declare(strict_types=1);

namespace Sunrice\Cms\Actions\Entries;

use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Sunrice\Admin\Activity\ActivityLog;
use Sunrice\Cms\Events\EntryCreated;
use Sunrice\Cms\Models\Entry;
use Sunrice\Cms\Models\EntryTranslation;
use Sunrice\Cms\Support\Slugs;

/**
 * Copies an entry, every language's draft, as a new draft entry: titles
 * get " (copy)" and slugs "-copy" (made unique). Nothing is published:
 * the copy's terms are the entry's as the editor shows them
 * (draftTermIds()), chosen and not published yet, so the copy isn't
 * listed under them until it's published.
 *
 * @api
 */
final class DuplicateEntry
{
    public function __construct(private readonly ActivityLog $activity, private readonly SaveEntryTerms $terms) {}

    public function handle(Entry $entry): Entry
    {
        $entry->loadMissing('translations');

        $copy = DB::transaction(function () use ($entry): Entry {
            $copy = Entry::query()->create([
                'collection_id' => $entry->collection_id, 'author_id' => auth()->id(), 'parent_id' => $entry->parent_id,
                'template' => $entry->template, 'blueprint' => $entry->blueprint, 'sort_order' => MoveEntry::last($entry->collection_id),
            ]);
            foreach ($entry->translations as $translation) {
                $copy->translations()->create([
                    'collection_id' => $translation->collection_id,
                    'locale' => $translation->locale,
                    'status' => EntryTranslation::DRAFT,
                    'draft_title' => Str::limit($translation->draft_title, 240, '').' (copy)',
                    'draft_slug' => self::slug($translation),
                    'draft_data' => $translation->draft_data,
                ]);
            }
            $this->terms->setDraft($copy, $entry->draftTermIds());

            return $copy;
        });
        $copy->load('translations');
        $this->activity->record('duplicated', 'entry', $copy, TrashEntry::label($copy), ['from' => $entry->id]);
        $first = $copy->translations->sortBy('id')->first();
        if ($first !== null) {
            EntryCreated::dispatch($first, $entry);
        }

        return $copy;
    }

    private static function slug(EntryTranslation $translation): string
    {
        $source = ! Slugs::nativeEnabled() && Slugs::hasCjk($translation->draft_slug)
            ? Slugs::fromTitle($translation->draft_title, 'entry')
            : $translation->draft_slug;
        $base = Str::limit($source, 185, '').'-copy';
        $slug = $base;
        for ($i = 2; EntryInput::taken($slug, $translation->collection_id, $translation->locale, null); $i++) {
            $slug = "{$base}-{$i}";
        }

        return $slug;
    }
}
