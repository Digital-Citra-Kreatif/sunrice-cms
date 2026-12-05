<?php

declare(strict_types=1);

namespace Sunrice\Cms\View\Components;

use Illuminate\Support\HtmlString;
use Sunrice\Cms\Site\SiteCsp;

/**
 * The search components' default styles and the search box's script,
 * printed inline (with the CSP nonce) once per page, on the pages that
 * use them only: resources/site/search.css and search-box.js.
 *
 * @internal
 */
final class SearchAssets
{
    /** `<style>` the first time on this request, else nothing. */
    public static function style(): HtmlString
    {
        return self::once('style', fn (): string => '<style'.self::nonce().'>'.self::read('search.css').'</style>');
    }

    /** `<script>` the first time on this request, else nothing. */
    public static function script(): HtmlString
    {
        return self::once('script', fn (): string => '<script'.self::nonce().'>'.self::read('search-box.js').'</script>');
    }

    /** @param  \Closure(): string  $make */
    private static function once(string $what, \Closure $make): HtmlString
    {
        $attributes = request()->attributes;
        $key = 'sunrice-cms.search-'.$what;
        if ($attributes->get($key) === true) {
            return new HtmlString('');
        }
        $attributes->set($key, true);

        return new HtmlString($make());
    }

    private static function nonce(): string
    {
        $nonce = SiteCsp::nonce();

        return $nonce === '' ? '' : ' nonce="'.e($nonce).'"';
    }

    /** @var array<string, string> the files read, for the life of the app */
    private static array $read = [];

    /** The file without its comments and indentation (smaller pages). */
    private static function read(string $file): string
    {
        return self::$read[$file] ??= (function () use ($file): string {
            $source = (string) file_get_contents(dirname(__DIR__, 3).'/resources/site/'.$file);
            $source = (string) preg_replace('#^\s*/\*.*?\*/\s*#s', '', $source);
            $lines = array_filter(array_map(trim(...), explode("\n", $source)), fn (string $line): bool => $line !== '' && ! str_starts_with($line, '//') && ! str_starts_with($line, '/*'));

            return implode("\n", $lines);
        })();
    }
}
