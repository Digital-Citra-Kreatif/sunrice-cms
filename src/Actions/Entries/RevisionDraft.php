<?php

declare(strict_types=1);

namespace Sunrice\Cms\Actions\Entries;

use Illuminate\Validation\ValidationException;
use Sunrice\Cms\Models\Entry;
use Sunrice\Cms\Models\EntryTranslation;
use Sunrice\Cms\Support\Ids;

/** @internal Locks the draft while a revision or an undo snapshot replaces it. */
final class RevisionDraft
{
    public static function lock(EntryTranslation $translation, int $version): void
    {
        $stored = EntryTranslation::query()->whereKey($translation->id)->lockForUpdate()->firstOrFail();
        if ($stored->version !== $version) {
            throw ValidationException::withMessages(['version' => __('Someone else saved this entry after you opened it. Reload to see their changes.')]);
        }

        $translation->setRawAttributes($stored->getAttributes(), true);
    }

    /** @return array{draft: list<int>, live: list<int>} */
    public static function lockTerms(Entry $entry): array
    {
        $stored = Entry::query()->whereKey($entry->id)->lockForUpdate()->firstOrFail(['draft_terms']);
        $entry->draft_terms = $stored->draft_terms;
        $entry->syncOriginalAttribute('draft_terms');

        // On InnoDB an ordinary read can still see the caller's earlier snapshot.
        $live = Ids::of($entry->terms()->lockForUpdate()->pluck('sunrice_terms.id'));

        return ['draft' => $entry->hasUnpublishedTerms() ? $entry->draftTermIds() : $live, 'live' => $live];
    }

    /** @param list<int> $terms */
    public static function termsVersion(array $terms): string
    {
        sort($terms);

        return hash('sha256', implode(',', $terms));
    }

    /** @param list<int> $terms */
    public static function checkTerms(array $terms, ?string $version): void
    {
        if ($version !== null && self::termsVersion($terms) !== $version) {
            throw ValidationException::withMessages(['version' => __('Someone else changed this entry\'s terms. Reload to see them.')]);
        }
    }
}
