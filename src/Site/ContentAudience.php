<?php

declare(strict_types=1);

namespace Sunrice\Cms\Site;

use Illuminate\Database\Eloquent\Builder;
use Sunrice\Cms\Models\EntryTranslation;

/**
 * Bind this contract to enable visitor-specific rich text. Implementations
 * must not cache decisions across requests.
 *
 * @api
 */
interface ContentAudience
{
    /** @param list<string> $roles */
    public function allows(string $mode, array $roles): bool;

    /** Trusted HTML shown instead of a members-only suffix. */
    public function prompt(): string;

    /** @param array<string,mixed> $data
     * @return array<string,mixed>
     */
    public function fields(EntryTranslation $entry, array $data): array;

    /** @param Builder<EntryTranslation> $query */
    public function search(Builder $query): void;
}
