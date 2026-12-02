<?php

declare(strict_types=1);

namespace Sunrice\Cms\Fields\Types;

use Sunrice\Cms\Models\Entry;
use Sunrice\Cms\Models\Term;

/**
 * Queues entry and term IDs across a schema's Link fields and batch-loads
 * them once on first access, avoiding N+1 queries in repeaters and blocks.
 *
 * @internal
 */
final class LinkValidationBatch
{
    /** @var array<int, int> */
    private array $entryIds = [];

    /** @var array<int, int> */
    private array $termIds = [];

    /** @var array<int, Entry|null>|null */
    private ?array $entries = null;

    /** @var array<int, Term|null>|null */
    private ?array $terms = null;

    public function queueEntry(int $id): void
    {
        if ($id > 0) {
            $this->entryIds[$id] = $id;
        }
    }

    public function queueTerm(int $id): void
    {
        if ($id > 0) {
            $this->termIds[$id] = $id;
        }
    }

    public function entry(int $id): ?Entry
    {
        if ($id <= 0) {
            return null;
        }
        if ($this->entries === null) {
            $this->entries = [];
            $ids = array_values($this->entryIds + [$id => $id]);
            foreach (Entry::query()->with(['collection', 'translations'])->whereKey($ids)->get() as $entry) {
                $this->entries[$entry->id] = $entry;
            }
            foreach ($ids as $queued) {
                $this->entries[$queued] ??= null;
            }
        } elseif (! array_key_exists($id, $this->entries)) {
            $this->entries[$id] = Entry::query()->with(['collection', 'translations'])->find($id);
        }

        return $this->entries[$id];
    }

    public function term(int $id): ?Term
    {
        if ($id <= 0) {
            return null;
        }
        if ($this->terms === null) {
            $this->terms = [];
            $ids = array_values($this->termIds + [$id => $id]);
            foreach (Term::query()->with('taxonomy.collections')->whereKey($ids)->get() as $term) {
                $this->terms[$term->id] = $term;
            }
            foreach ($ids as $queued) {
                $this->terms[$queued] ??= null;
            }
        } elseif (! array_key_exists($id, $this->terms)) {
            $this->terms[$id] = Term::query()->with('taxonomy.collections')->find($id);
        }

        return $this->terms[$id];
    }
}
