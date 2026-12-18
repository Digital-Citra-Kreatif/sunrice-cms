<?php

declare(strict_types=1);

namespace Sunrice\Cms\Actions\Entries;

use Illuminate\Validation\ValidationException;
use Sunrice\Cms\Models\EntryTranslation;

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
}
