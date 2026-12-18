<?php

declare(strict_types=1);

namespace Sunrice\Cms\Structure;

use Sunrice\Admin\Media\Media;

/**
 * The storage identity used for media references in structure exports.
 *
 * @api
 */
final class MediaReference
{
    public const PREFIX = 'media://';

    public static function key(Media $media): string
    {
        return self::PREFIX.rawurlencode($media->disk).'/'.$media->path;
    }

    /** @return array{disk: string, path: string}|null */
    public static function parse(string $key): ?array
    {
        if (! str_starts_with($key, self::PREFIX)) {
            return null;
        }

        [$disk, $path] = array_pad(explode('/', substr($key, strlen(self::PREFIX)), 2), 2, '');
        if ($disk === '' || $path === '') {
            return null;
        }

        return ['disk' => rawurldecode($disk), 'path' => $path];
    }
}
