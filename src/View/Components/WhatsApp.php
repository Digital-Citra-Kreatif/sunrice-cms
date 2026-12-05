<?php

declare(strict_types=1);

namespace Sunrice\Cms\View\Components;

use Illuminate\Contracts\View\View;
use Illuminate\View\Component;
use InvalidArgumentException;
use Sunrice\Cms\Site\WhatsApp as Chat;
use Sunrice\Cms\Support\SafeUrl;

/**
 * A WhatsApp chat link to the site's number (Settings → Site → WhatsApp),
 * with a message about the page:
 *
 *     <x-sunrice-cms::whatsapp />                                   a button: icon and "Chat on WhatsApp"
 *     <x-sunrice-cms::whatsapp variant="floating" position="left" />  a round button fixed in a bottom corner
 *     <x-sunrice-cms::whatsapp variant="link" label="Ask us" />      a plain link
 *     <x-sunrice-cms::whatsapp variant="plain" class="my-button" />  the glyph and label, styled by your own classes
 *     <x-sunrice-cms::whatsapp :href="route('chat')" />              through an address of your own that redirects to WhatsApp
 *     <x-sunrice-cms::whatsapp message="Hi! About {title} ({query.ref}): {url}" query="variant,utm_source" />
 *
 * `message` is a template (default: the site's, Chat::message()) with
 * `{title}` (the page's title), `{url}` (the page's address: no query
 * string but the parameters listed in `query`) and `{query.NAME}` (that
 * parameter's value), and any placeholder given in `values`
 * (`:values="['product' => 'Sofa']"`, for plugins). `phone` instead of
 * the site's number; `title` and `url` instead of the page's. Renders
 * nothing without a number. `href`: an address of the app's own that
 * leads to WhatsApp (to count clicks or choose among several numbers),
 * which then makes the message: the number, message and placeholders
 * aren't used, and the link isn't rebuilt in the browser.
 *
 * Kept pages (the page cache) are shared by every visitor of an address
 * whatever its query string, so the link is rendered with what the
 * address's path says (the title and the address without its query), and
 * a small script fills `{url}`'s kept parameters and `{query.NAME}` from
 * the visitor's own address in the browser. The link carries its parts
 * in `data-sunrice-whatsapp`; a `sunrice:whatsapp` event on it with
 * `detail: {values: {...}}` changes placeholder values and rebuilds it.
 *
 * @api
 */
final class WhatsApp extends Component
{
    public const VARIANTS = ['button', 'floating', 'link', 'plain'];

    public const POSITIONS = ['right', 'left'];

    /** Set once a floating button is on the page, so the site-wide one isn't added twice. */
    public const FLOATING_SHOWN = 'sunrice-cms.whatsapp.floating';

    /** The number, in international digits; null: nothing to render. */
    public ?string $number;

    public string $template;

    /**
     * The query parameters kept in {url} and read by {query.NAME}.
     *
     * @var list<string>
     */
    public array $queryNames;

    /** @var array<string, string> placeholder => value, as rendered */
    public array $filled = [];

    public string $href = '';

    public string $text;

    /** Whether the link goes to an address of the app's own (`href`), not straight to wa.me. */
    public bool $via = false;

    /** @var array<string, string> the files read, by type */
    private static array $assets = [];

    /**
     * @param  'button'|'floating'|'link'|'plain'|string  $variant
     * @param  'right'|'left'|'bottom-right'|'bottom-left'|string  $position  floating only
     * @param  string|list<string>|null  $query  parameters kept in {url} ("variant,utm_source")
     * @param  array<array-key, mixed>  $values  more placeholders: name => value (a string, number or null)
     */
    public function __construct(
        public string $variant = 'button',
        public ?string $label = null,
        public ?string $message = null,
        string|array|null $query = null,
        public ?string $phone = null,
        public string $position = 'right',
        public ?string $title = null,
        public ?string $url = null,
        public array $values = [],
        public bool $icon = true,
        ?string $href = null,
    ) {
        $this->position = str_replace('bottom-', '', $position);
        foreach (['variant' => [$this->variant, self::VARIANTS], 'position' => [$this->position, self::POSITIONS]] as $prop => [$value, $allowed]) {
            if (! in_array($value, $allowed, true)) {
                throw new InvalidArgumentException("<x-sunrice-cms::whatsapp> {$prop}=\"{$value}\": use ".implode(' or ', $allowed).'.');
            }
        }
        $chat = app(Chat::class);
        $this->number = $phone !== null && trim($phone) !== '' ? Chat::normalize($phone) : $chat->number();
        $this->text = $label !== null && trim($label) !== '' ? $label : (string) __('sunrice-cms::site.whatsapp.label');
        $this->template = $message ?? $chat->message();
        $this->queryNames = Chat::queryNames($query);
        if ($href !== null && trim($href) !== '') {
            // An address of the app's own that leads to WhatsApp (counting the click, choosing a number): it makes the message.
            if (! SafeUrl::isSafe($href)) {
                throw new InvalidArgumentException('<x-sunrice-cms::whatsapp> href: use an http(s) address or a path.');
            }
            $this->href = trim($href);
            $this->via = true;
            $this->markFloating();

            return;
        }
        if ($this->number === null) {
            return;
        }

        $used = Chat::placeholders($this->template);
        $filled = [];
        foreach ($values as $name => $value) {
            if (is_string($name) && preg_match(Chat::PLACEHOLDER, '{'.$name.'}') === 1 && (is_scalar($value) || $value === null)) {
                $filled[$name] = trim((string) $value);
            }
        }
        if (in_array('title', $used, true) && ! array_key_exists('title', $filled)) {
            $filled['title'] = $title ?? $chat->pageTitle();
        }
        if (! array_key_exists('url', $filled)) {
            // The address without its query: a kept page is shared by every query string. The script adds the kept parameters.
            $filled['url'] = $url ?? url()->current();
        }
        $this->filled = $filled;
        $this->href = Chat::link($this->number, Chat::fill($this->template, $filled));
        $this->markFloating();
    }

    private function markFloating(): void
    {
        if ($this->variant === 'floating') {
            request()->attributes->set(self::FLOATING_SHOWN, true);
        }
    }

    public function shouldRender(): bool
    {
        return $this->via || $this->number !== null;
    }

    /** What the script needs to rebuild the link in the browser; null for an `href` of the app's own. */
    public function chatData(): ?string
    {
        if ($this->via) {
            return null;
        }

        return (string) json_encode([
            'phone' => $this->number,
            'message' => $this->template,
            'values' => (object) $this->filled,
            'query' => $this->queryNames,
            // No title from the page (an app's own page): the browser's document.title.
            'documentTitle' => in_array('title', Chat::placeholders($this->template), true) && ($this->filled['title'] ?? '') === '',
        ], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    }

    /**
     * The component's own CSS or script (resources/site/whatsapp.{css,js}),
     * printed inline once per page.
     *
     * @param  'css'|'js'  $type
     */
    public static function asset(string $type): string
    {
        $type = $type === 'css' ? 'css' : 'js';

        return self::$assets[$type] ??= trim((string) file_get_contents(dirname(__DIR__, 3).'/resources/site/whatsapp.'.$type));
    }

    public function render(): View
    {
        return view('sunrice-cms::components.whatsapp');
    }
}
