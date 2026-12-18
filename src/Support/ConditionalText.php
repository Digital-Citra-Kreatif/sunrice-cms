<?php

declare(strict_types=1);

namespace Sunrice\Cms\Support;

use Dom\HTMLDocument;
use Sunrice\Cms\Models\EntryTranslation;
use Sunrice\Cms\Site\ContentAudience;

/** @internal One projection for page values, data exports and the public index. */
final class ConditionalText
{
    /** @param array<string,mixed> $data
     * @return array<string,mixed>
     */
    public static function fields(EntryTranslation $entry, array $data): array
    {
        return app()->bound(ContentAudience::class) ? app(ContentAudience::class)->fields($entry, $data) : $data;
    }

    public static function render(string $html, bool $index = false, bool $preview = false): string
    {
        if (! str_contains($html, 'data-paywall') && ! str_contains($html, 'data-audience')) {
            return $html;
        }

        $policy = ! $index && app()->bound(ContentAudience::class) ? app(ContentAudience::class) : null;
        $doc = HTMLDocument::createFromString('<!DOCTYPE html><body>'.$html, LIBXML_NOERROR, 'UTF-8');
        $body = $doc->body;
        if ($body === null) {
            return '';
        }
        $cut = false;
        foreach ($body->querySelectorAll('hr[data-paywall]') as $divider) {
            if (! $preview && ! $policy?->allows('members', [])) {
                // End the entire field even if a pasted divider is inside a list.
                for ($node = $divider; $node !== null && $node !== $body; $node = $node->parentElement) {
                    while (($next = $node->nextSibling) !== null) {
                        $node->parentNode?->removeChild($next);
                    }
                }
                $cut = true;
            }
            $divider->remove();
            if ($cut) {
                break;
            }
        }
        foreach ($body->querySelectorAll('section[data-audience]') as $section) {
            $mode = $section->getAttribute('data-audience') ?? '';
            $roles = json_decode($section->getAttribute('data-roles') ?? '[]', true);
            $valid = is_array($roles) && array_is_list($roles) && array_filter($roles, is_string(...)) === $roles;
            if (! $preview && ! ($valid && $policy?->allows($mode, $roles))) {
                $section->remove();

                continue;
            }
            while (($child = $section->firstChild) !== null) {
                $section->parentNode?->insertBefore($child, $section);
            }
            $section->remove();
        }

        return $body->innerHTML.($cut ? ($policy?->prompt() ?? '') : '');
    }
}
