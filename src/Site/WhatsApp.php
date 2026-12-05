<?php

declare(strict_types=1);

namespace Sunrice\Cms\Site;

use Sunrice\Cms\Settings\SiteSettings;
use Sunrice\Cms\Support\Locales;
use Sunrice\Cms\Support\Seo;

/**
 * WhatsApp chat links (wa.me) for the site: the number from Settings →
 * Site → WhatsApp, the message templates and their placeholders. What
 * <x-sunrice-cms::whatsapp> uses; plugins build on it too.
 *
 *     $whatsapp = app(WhatsApp::class);
 *     $whatsapp->number();                                  // '6281234567890', or null
 *     WhatsApp::normalize('0812-3456-7890');                // '6281234567890'
 *     WhatsApp::fill('Hi! {title} {url}', ['title' => 'About', 'url' => 'https://acme.test/about']);
 *     WhatsApp::link('6281234567890', 'Hi!');               // 'https://wa.me/6281234567890?text=Hi%21'
 *     WhatsApp::withQuery('https://acme.test/p', ['variant' => '3', 'x' => '1'], ['variant']); // '…/p?variant=3'
 *
 * Placeholders are `{name}` (lowercase letters, digits, `_`): `{title}`
 * (the page's title), `{url}` (the page's address) and `{query.NAME}` (a
 * query string value) for the component, and any a caller fills.
 * Placeholders without a value are left out.
 *
 * @api
 */
final class WhatsApp
{
    /** What a placeholder looks like: {title}, {url}, {query.utm_source}, {product}. */
    public const PLACEHOLDER = '/\{([a-z][a-z0-9_]*(?:\.[A-Za-z0-9_\-]+)?)\}/';

    /** Query parameter names the component may keep or read ({query.NAME}). */
    public const QUERY_NAME = '/^[A-Za-z0-9_\-]{1,64}$/';

    /** The country code numbers starting with a single 0 get (Indonesia). */
    public const COUNTRY_CODE = '62';

    public function __construct(private readonly SiteSettings $settings) {}

    /** The site's number (Settings → Site → WhatsApp), in international digits; null without a usable one. */
    public function number(): ?string
    {
        return self::normalize($this->settings->whatsapp);
    }

    /**
     * The site's default message in a language (the page's when null):
     * its line in Settings → Site's other languages, else the message set,
     * else the site's words (sunrice-cms::site.whatsapp.message).
     */
    public function message(?string $locale = null): string
    {
        $locale ??= Locales::current();
        if ($locale !== Locales::default()) {
            foreach (preg_split('/\R/', $this->settings->whatsappMessages) ?: [] as $line) {
                [$code, $text] = array_pad(array_map(trim(...), explode(':', $line, 2)), 2, '');
                if ($code === $locale && $text !== '') {
                    return $text;
                }
            }
        }
        if (trim($this->settings->whatsappMessage) !== '' && $locale === Locales::default()) {
            return trim($this->settings->whatsappMessage);
        }
        $words = __('sunrice-cms::site.whatsapp.message', [], $locale);

        return is_string($words) ? $words : '';
    }

    /** Whether the site shows its floating button on every page (Settings → Site → WhatsApp). */
    public function floatingEverywhere(): bool
    {
        return $this->settings->whatsappFloating && $this->number() !== null;
    }

    /**
     * A number as wa.me wants it: digits only, with the country code.
     * "0812-3456-7890" → "6281234567890" (a single leading 0 is
     * Indonesian: COUNTRY_CODE), "+65 9123 4567" and "0065 9123 4567" →
     * "6591234567". Null when it can't be one (fewer than 8 or more than
     * 15 digits).
     */
    public static function normalize(?string $number): ?string
    {
        $number = trim((string) $number);
        if ($number === '') {
            return null;
        }
        $digits = (string) preg_replace('/\D+/', '', $number);
        if (str_starts_with($number, '+')) {
            // As written.
        } elseif (str_starts_with($digits, '00')) {
            $digits = substr($digits, 2);
        } elseif (str_starts_with($digits, '0')) {
            $digits = self::COUNTRY_CODE.substr($digits, 1);
        }

        return preg_match('/^[1-9]\d{7,14}$/', $digits) === 1 ? $digits : null;
    }

    /**
     * A template with its placeholders filled: `{name}` by `$values['name']`
     * (`{query.utm_source}` by `$values['query.utm_source']`). Placeholders
     * without a value are left out, with what they leave behind: a line
     * whose placeholders are all empty ("SKU: {sku}"), empty brackets
     * ("Sofa ()" → "Sofa"), a dash, dot or bar left dangling at either end
     * of a line ("Sofa — " → "Sofa") and double spaces. Each line is
     * trimmed; lines without placeholders are kept as written.
     *
     * @param  array<string, scalar|null>  $values
     */
    public static function fill(string $template, array $values): string
    {
        $lines = [];
        foreach (preg_split('/\R/', $template) ?: [] as $line) {
            $used = 0;
            $empty = 0;
            $filled = (string) preg_replace_callback(self::PLACEHOLDER, function (array $match) use ($values, &$used, &$empty): string {
                $value = $values[$match[1]] ?? null;
                $value = is_scalar($value) ? trim((string) $value) : '';
                $used++;
                $empty += $value === '' ? 1 : 0;

                return $value;
            }, $line);
            if ($used > 0 && $used === $empty) {
                continue;
            }
            if ($empty > 0) {
                $filled = (string) preg_replace(['/\(\s*\)|\[\s*\]/u', '/[ \t]{2,}/', '/\s+([,.;:!?)])/u', '/\s+[—–·|-]+\s*$/u', '/^\s*[—–·|-]+\s+/u'], ['', ' ', '$1', '', ''], $filled);
            }
            $lines[] = trim($filled);
        }

        return trim((string) preg_replace("/\n{3,}/", "\n\n", implode("\n", $lines)));
    }

    /**
     * The placeholders a template uses, in order, once each: ['title', 'url', 'query.ref'].
     *
     * @return list<string>
     */
    public static function placeholders(string $template): array
    {
        preg_match_all(self::PLACEHOLDER, $template, $matches);

        return array_values(array_unique($matches[1]));
    }

    /** The chat link: https://wa.me/{number}, with ?text= when there is a message. */
    public static function link(string $number, string $text = ''): string
    {
        return 'https://wa.me/'.$number.($text !== '' ? '?text='.rawurlencode($text) : '');
    }

    /**
     * An address with only the listed query parameters of `$query` kept,
     * in the listed order (empty values left out): what `{url}` is with
     * the component's `query`.
     *
     * @param  array<string, mixed>  $query
     * @param  list<string>  $keep
     */
    public static function withQuery(string $url, array $query, array $keep): string
    {
        $kept = [];
        foreach ($keep as $name) {
            $value = $query[$name] ?? null;
            if (is_scalar($value) && (string) $value !== '') {
                $kept[$name] = (string) $value;
            }
        }
        $url = explode('#', $url, 2)[0];
        $url = explode('?', $url, 2)[0];

        return $kept === [] ? $url : $url.'?'.http_build_query($kept, '', '&', PHP_QUERY_RFC3986);
    }

    /**
     * Query parameter names from "variant, utm_source" or a list; names
     * that can't be one (QUERY_NAME) are dropped.
     *
     * @param  string|list<string>|null  $names
     * @return list<string>
     */
    public static function queryNames(string|array|null $names): array
    {
        $names = is_string($names) ? explode(',', $names) : ($names ?? []);

        return array_values(array_unique(array_filter(array_map(fn (mixed $name): string => trim((string) $name), $names),
            fn (string $name): bool => preg_match(self::QUERY_NAME, $name) === 1)));
    }

    /**
     * The title of the page shown, for {title}: its own (an SEO title when
     * it has one), the site's name on the homepage or a page without one.
     */
    public function pageTitle(): string
    {
        $page = Page::current();
        $title = $page !== null ? trim(Seo::forPage($page)['page_title']) : '';

        return $title !== '' ? $title : ($page !== null ? $this->settings->name() : '');
    }
}
