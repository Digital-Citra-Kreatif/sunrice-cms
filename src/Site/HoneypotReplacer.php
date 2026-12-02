<?php

declare(strict_types=1);

namespace Sunrice\Cms\Site;

use Spatie\Honeypot\Honeypot;
use Spatie\ResponseCache\Replacers\Replacer;
use Symfony\Component\HttpFoundation\Response;

/**
 * Gives each visitor of a kept page their own honeypot fields, as
 * CsrfTokenReplacer does the CSRF token: the time the form was shown
 * (`valid_from`) is the moment the kept page is served, not when it was
 * rendered, so the honeypot's "too fast" check still turns away bots,
 * and the trap field's random name differs per visitor. The CMS adds it
 * to `responsecache.replacers` with `sunrice-cms.cache.pages` on.
 *
 * @api
 */
class HoneypotReplacer implements Replacer
{
    protected const PLACEHOLDER_HEADER = 'X-Sunrice-Honeypot-Placeholder';

    public function prepareResponseToCache(Response $response): void
    {
        $content = $response->getContent();
        $honeypot = $this->honeypot();
        if (! is_string($content) || $content === '' || $honeypot === null) {
            return;
        }
        $validFrom = '__sunrice_hv_'.bin2hex(random_bytes(16)).'__';
        $name = '__sunrice_hn_'.bin2hex(random_bytes(16)).'__';
        // The time shown: <input name="valid_from" ... value="…">.
        $content = (string) preg_replace('/(name="'.preg_quote($honeypot->validFromFieldName(), '/').'"[^>]*?\svalue=")[^"]*(")/s', '${1}'.$validFrom.'${2}', $content, -1, $validCount);
        // The trap's random name (its id, name and wrapper's id).
        $nameCount = 0;
        if ($honeypot->randomizeNameFieldName()) {
            $content = (string) preg_replace('/\b'.preg_quote($honeypot->unrandomizedNameFieldName(), '/').'_[A-Za-z0-9]{16}\b/', $name, $content, -1, $nameCount);
        }
        if ($validCount > 0 || $nameCount > 0) {
            $response->setContent($content);
            $response->headers->set(self::PLACEHOLDER_HEADER, $validFrom.'|'.$name);
        }
    }

    public function replaceInCachedResponse(Response $response): void
    {
        $token = $response->headers->get(self::PLACEHOLDER_HEADER);
        $response->headers->remove(self::PLACEHOLDER_HEADER);
        if (! is_string($token) || ! str_contains($token, '|')) {
            return;
        }
        [$validFrom, $name] = explode('|', $token, 2);
        $content = $response->getContent();
        $honeypot = $this->honeypot();
        if (! is_string($content) || $honeypot === null || $validFrom === '' || $name === '' || (! str_contains($content, $validFrom) && ! str_contains($content, $name))) {
            return;
        }
        $response->setContent(str_replace([$validFrom, $name], [$honeypot->encryptedValidFrom(), $honeypot->nameFieldName()], $content));
    }

    private function honeypot(): ?Honeypot
    {
        return config('honeypot.enabled') === true ? app(Honeypot::class) : null;
    }
}
