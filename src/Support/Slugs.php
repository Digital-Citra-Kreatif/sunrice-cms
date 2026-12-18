<?php

declare(strict_types=1);

namespace Sunrice\Cms\Support;

use Illuminate\Support\Str;
use Normalizer;

/** @internal Native CJK slugs are stored as NFC text and encoded only in public URLs. */
final class Slugs
{
    private const CJK = '\p{Han}\p{Hiragana}\p{Katakana}\p{Hangul}\x{30FC}';

    public const SEGMENT = '[a-z0-9'.self::CJK.']+(?:-[a-z0-9'.self::CJK.']+)*';

    public const NATIVE = '~\A'.self::SEGMENT.'\z~u';

    public static function nativeEnabled(): bool
    {
        return config('sunrice-cms.native_cjk_slugs') === true;
    }

    public static function normalize(string $slug): string
    {
        $normalized = Normalizer::normalize($slug, Normalizer::FORM_C);

        return is_string($normalized) ? $normalized : $slug;
    }

    public static function fromTitle(string $title, string $fallback): string
    {
        if (! self::nativeEnabled() || ! self::hasCjk($title)) {
            return trim(Str::limit(Str::slug($title), 190, ''), '-') ?: $fallback;
        }
        $parts = preg_split('~(['.self::CJK.']+)~u', self::normalize($title), flags: PREG_SPLIT_DELIM_CAPTURE);
        if ($parts === false) {
            return $fallback;
        }
        // Transliterate the other text as before, keeping whitespace and punctuation as separators.
        foreach ($parts as $i => $part) {
            if ($i % 2 === 0) {
                $parts[$i] = preg_replace('/[^a-z0-9]+/', '-', strtolower(Str::ascii($part))) ?? '';
            }
        }

        return trim(mb_substr(implode('', $parts), 0, 190, 'UTF-8'), '-') ?: $fallback;
    }

    public static function hasCjk(string $value): bool
    {
        return preg_match('~['.self::CJK.']~u', $value) === 1;
    }

    /**
     * Decode one layer and only complete CJK slug segments. Encoded ASCII
     * aliases, separators and malformed escapes stay untouched.
     */
    public static function decodePath(string $path): string
    {
        if (! str_contains($path, '%') && ! self::hasCjk($path)) {
            return $path;
        }

        return implode('/', array_map(function (string $segment): string {
            $decoded = rawurldecode($segment);
            if ($decoded !== $segment && preg_replace_callback('/%[0-9a-f]{2}/i', fn (array $pair): string => strtoupper($pair[0]), $segment) !== rawurlencode($decoded)) {
                return $segment;
            }
            if (! self::hasCjk($decoded)) {
                return $segment;
            }
            $slug = self::normalize($decoded);

            return preg_match(self::NATIVE, $slug) === 1 ? $slug : $segment;
        }, explode('/', $path)));
    }

    /** Encode native segments while keeping any existing escapes, query and fragment. */
    public static function encodePath(string $path): string
    {
        if (! self::hasCjk($path)) {
            return $path;
        }
        [$pathname, $suffix] = (preg_split('/(?=[?#])/', $path, 2) ?: []) + [0 => $path, 1 => ''];

        return implode('/', array_map(fn (string $segment): string => self::hasCjk($segment) && preg_match(self::NATIVE, $segment) === 1
            ? rawurlencode($segment) : $segment, explode('/', $pathname))).$suffix;
    }
}
