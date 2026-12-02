<?php

declare(strict_types=1);

namespace Sunrice\Cms\Site;

use Spatie\ResponseCache\Serializers\JsonSerializer;
use Symfony\Component\HttpFoundation\Response;
use UnexpectedValueException;

/**
 * Keeps pages without their cookies: the session cookie of the visitor
 * who happened to be first must never reach anyone else. Each visitor
 * gets their own when a kept page is served.
 *
 * Each page is kept with a format mark. One kept by an earlier version
 * (no mark) that has the old fixed nonce or spam-trap placeholders, from
 * before CspNonceReplacer and HoneypotReplacer used one of their own per
 * page, is refused when read: the response cache then renders the page
 * again and keeps that, instead of serving it with a nonce no policy
 * allows and a spam trap that rejects everyone.
 *
 * @internal
 */
final class PageCacheSerializer extends JsonSerializer
{
    /** What pages kept by earlier versions hold where the nonce and spam trap go. */
    private const LEGACY_PLACEHOLDERS = ['__sunrice_csp_nonce__', '__sunrice_honeypot_valid_from__', '__sunrice_honeypot_name__'];

    /** The format mark: kept with the page, never served. */
    private const FORMAT_HEADER = 'X-Sunrice-Page-Cache';

    private const FORMAT = '2';

    public function unserialize(string $serializedResponse): Response
    {
        $response = parent::unserialize($serializedResponse);
        $marked = $response->headers->get(self::FORMAT_HEADER) === self::FORMAT;
        $response->headers->remove(self::FORMAT_HEADER);
        $content = $response->getContent();
        if (! $marked && is_string($content)) {
            foreach (self::LEGACY_PLACEHOLDERS as $placeholder) {
                if (str_contains($content, $placeholder)) {
                    throw new UnexpectedValueException('A page kept by an earlier version of the page cache: it is rendered again.');
                }
            }
        }

        return $response;
    }

    public function serialize(Response $response): string
    {
        $kept = clone $response;
        $kept->headers->remove('Set-Cookie');
        $kept->headers->set(self::FORMAT_HEADER, self::FORMAT);

        return parent::serialize($kept);
    }
}
