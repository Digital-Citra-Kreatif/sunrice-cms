<?php

declare(strict_types=1);

namespace Sunrice\Cms\Site;

use Illuminate\Support\HtmlString;

/**
 * How site search reads what a visitor types (Search): the words are
 * matched one by one, in any order, each in the title or the text: "tea
 * green" finds "Green tea". Each word also matches as its plain form
 * ("guides" → "guide", "buku-buku" → "buku") and as any word of its
 * synonym group (`sunrice-cms.search.synonyms`: [['kopi', 'coffee'], …]).
 * Small words ("the", "untuk") are skipped unless nothing else is left.
 *
 *     app(SearchWords::class)->groups('Coffee guides'); // [['coffee'], ['guides', 'guide']]
 *     SearchWords::highlight('Green tea', 'tea');       // Green <mark>tea</mark>
 *
 * @api
 */
final class SearchWords
{
    /** At most this many words are matched; the rest of a long query is ignored. */
    public const MAX_WORDS = 6;

    /** Words that would match almost everything (English and Indonesian). */
    private const SKIPPED = ['a', 'an', 'and', 'the', 'of', 'for', 'with', 'in', 'on', 'to', 'or', 'is', 'are', 'dan', 'atau', 'di', 'ke', 'untuk', 'yang', 'dengan', 'dari', 'ini', 'itu'];

    /**
     * The words to match, each with the forms that count as it: as typed,
     * its plain form and its synonyms. Lower case, duplicates removed.
     *
     * @return list<list<string>>
     */
    public function groups(string $query): array
    {
        $synonyms = $this->synonyms();
        $groups = [];
        foreach ($this->words($query) as $word) {
            $forms = [$word, ...self::stems($word)];
            foreach ($synonyms as $group) {
                if (array_intersect($forms, $group) !== []) {
                    $forms = [...$forms, ...$group];
                }
            }
            $groups[] = array_values(array_unique($forms));
        }

        return $groups;
    }

    /**
     * The query's words: lower case, split at spaces and commas, without
     * punctuation around them, small words left out (unless nothing else
     * is left), at most MAX_WORDS. A query of punctuation only ("%") is
     * one word as typed.
     *
     * @return list<string>
     */
    public function words(string $query): array
    {
        $query = mb_strtolower(trim($query));
        $all = array_values(array_unique(array_filter(
            array_map(fn (string $word): string => (string) preg_replace('/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/u', '', $word), preg_split('/[\s,]+/u', $query) ?: []),
            fn (string $word): bool => $word !== '',
        )));
        if ($all === []) {
            return $query === '' ? [] : [mb_substr($query, 0, 50)];
        }
        $kept = array_values(array_filter($all, fn (string $word): bool => ! in_array($word, self::SKIPPED, true) && (mb_strlen($word) > 1 || ctype_digit($word))));

        return array_slice($kept !== [] ? $kept : $all, 0, self::MAX_WORDS);
    }

    /**
     * The word without a plural ending, when it has one: English (guides →
     * guide, boxes → box, stories → story, shelves → shelf) and Indonesian
     * doubling (buku-buku → buku).
     *
     * @return list<string>
     */
    public static function stems(string $word): array
    {
        if (preg_match('/^(\p{L}+)-(\p{L}+)$/u', $word, $double) === 1 && $double[1] === $double[2]) {
            return [$double[1]];
        }
        $length = mb_strlen($word);
        if ($length < 4 || ! str_ends_with($word, 's') || str_ends_with($word, 'ss') || str_ends_with($word, 'us') || str_ends_with($word, 'is') || preg_match('/\d/', $word) === 1) {
            return [];
        }
        $stems = [mb_substr($word, 0, -1)];
        if (str_ends_with($word, 'ies') && $length > 4) {
            $stems[] = mb_substr($word, 0, -3).'y';
        } elseif (str_ends_with($word, 'ves') && $length > 4) {
            $stems[] = mb_substr($word, 0, -3).'f';
        } elseif (preg_match('/(ch|sh|x|z|ss)es$/', $word) === 1) {
            $stems[] = mb_substr($word, 0, -2);
        }

        return array_values(array_unique($stems));
    }

    /**
     * The site's synonym groups, lower case: `sunrice-cms.search.synonyms`,
     * groups of two words or more.
     *
     * @return list<list<string>>
     */
    public function synonyms(): array
    {
        $configured = config('sunrice-cms.search.synonyms', []);
        $groups = [];
        foreach (is_array($configured) ? $configured : [] as $group) {
            $words = array_values(array_unique(array_filter(array_map(
                fn (mixed $word): string => is_string($word) ? mb_strtolower(trim($word)) : '',
                is_array($group) ? $group : [],
            ), fn (string $word): bool => $word !== '')));
            if (count($words) > 1) {
                $groups[] = $words;
            }
        }

        return $groups;
    }

    /**
     * Every form of every word of the query, longest first (what
     * highlight() marks).
     *
     * @return list<string>
     */
    public function forms(string $query): array
    {
        $forms = array_values(array_unique(array_merge(...$this->groups($query) ?: [[]])));
        usort($forms, fn (string $a, string $b): int => mb_strlen($b) <=> mb_strlen($a));

        return $forms;
    }

    /**
     * Plain text, escaped, with the query's words (any of their forms)
     * in `<mark>`: safe to print with {{ }}.
     */
    public static function highlight(?string $text, string $query): HtmlString
    {
        $text ??= '';
        $pattern = self::pattern(app(self::class)->forms($query));
        if ($pattern === null || $text === '') {
            return new HtmlString(e($text));
        }
        $parts = preg_split($pattern, $text, -1, PREG_SPLIT_DELIM_CAPTURE) ?: [$text];
        $html = '';
        foreach ($parts as $i => $part) {
            $html .= $i % 2 === 1 ? '<mark>'.e($part).'</mark>' : e($part);
        }

        return new HtmlString($html);
    }

    /**
     * A part of a longer plain text around the first of the query's words
     * it holds (its start when none), cut at words, with "…" where it's
     * cut, highlighted.
     */
    public static function excerpt(?string $text, string $query, int $length = 160): HtmlString
    {
        $text = trim((string) $text);
        $length = max(40, $length);
        if (mb_strlen($text) <= $length) {
            return self::highlight($text, $query);
        }
        $first = null;
        foreach (app(self::class)->forms($query) as $form) {
            $at = mb_stripos($text, $form);
            if ($at !== false && ($first === null || $at < $first)) {
                $first = $at;
            }
        }
        $start = $first === null ? 0 : max(0, $first - (int) floor($length / 3));
        if ($start > 0) {
            // From the start of a word.
            $space = mb_strpos($text, ' ', $start);
            $start = $space !== false && $space < $first ? $space + 1 : $start;
        }
        $part = mb_substr($text, $start, $length);
        $cut = $start + mb_strlen($part) < mb_strlen($text);
        if ($cut && ($space = mb_strrpos($part, ' ')) !== false && $space > $length / 2) {
            $part = mb_substr($part, 0, $space);
        }

        return self::highlight(($start > 0 ? '… ' : '').trim($part).($cut ? ' …' : ''), $query);
    }

    /** @param  list<string>  $forms */
    private static function pattern(array $forms): ?string
    {
        $forms = array_values(array_filter($forms, fn (string $form): bool => $form !== ''));

        return $forms === [] ? null : '/('.implode('|', array_map(fn (string $form): string => preg_quote($form, '/'), $forms)).')/iu';
    }
}
