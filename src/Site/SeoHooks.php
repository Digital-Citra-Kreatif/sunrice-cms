<?php

declare(strict_types=1);

namespace Sunrice\Cms\Site;

use Closure;
use Illuminate\Database\Eloquent\Builder;
use Sunrice\Cms\Models\EntryTranslation;
use Sunrice\Cms\Support\Seo;

/**
 * The SEO hooks plugins register (Cms::seoUsing(),
 * Cms::structuredDataUsing(), Cms::sitemapImagesUsing(),
 * Cms::sitemapEntriesUsing(), Cms::sitemapUrlsUsing()), usually in a service provider's boot(); kept
 * for the life of the app.
 *
 * @phpstan-import-type SeoTags from Seo
 *
 * @internal
 */
final class SeoHooks
{
    /** @var list<Closure(array<string, mixed>, ?Page): array<string, mixed>> */
    private array $tags = [];

    /** @var list<Closure(list<array<string, mixed>>, ?Page, array<string, mixed>): array<array<string, mixed>>> */
    private array $graph = [];

    /** @var list<Closure(list<int>): iterable<mixed>> */
    private array $images = [];

    /** @var list<Closure(Builder<EntryTranslation>): mixed> */
    private array $entries = [];

    /** @var list<Closure(): iterable<mixed>> */
    private array $urls = [];

    /** @param Closure(array<string, mixed>, ?Page): array<string, mixed> $hook */
    public function tagsUsing(Closure $hook): void
    {
        $this->tags[] = $hook;
    }

    /** @param Closure(list<array<string, mixed>>, ?Page, array<string, mixed>): array<array<string, mixed>> $hook */
    public function graphUsing(Closure $hook): void
    {
        $this->graph[] = $hook;
    }

    /** @param Closure(list<int>): iterable<mixed> $hook  image URLs by entry id */
    public function imagesUsing(Closure $hook): void
    {
        $this->images[] = $hook;
    }

    /** @param Closure(Builder<EntryTranslation>): mixed $hook  narrows the query of the entries listed */
    public function entriesUsing(Closure $hook): void
    {
        $this->entries[] = $hook;
    }

    /**
     * The sitemap's entries, narrowed by each hook.
     *
     * @param  Builder<EntryTranslation>  $query
     * @return Builder<EntryTranslation>
     */
    public function entries(Builder $query): Builder
    {
        foreach ($this->entries as $hook) {
            $hook($query);
        }

        return $query;
    }

    /** @param Closure(): iterable<mixed> $hook  URLs, or arrays of `loc` and `lastmod` */
    public function urlsUsing(Closure $hook): void
    {
        $this->urls[] = $hook;
    }

    /**
     * The tags after each hook, in the order registered.
     *
     * @param  SeoTags  $tags
     * @return SeoTags
     */
    public function tags(array $tags, ?Page $page): array
    {
        foreach ($this->tags as $hook) {
            /** @var SeoTags $tags */
            $tags = [...$tags, ...$hook($tags, $page)];
        }

        return $tags;
    }

    /**
     * The structured data graph after each hook, in the order registered.
     *
     * @param  list<array<string, mixed>>  $graph
     * @param  array<string, mixed>  $tags
     * @return list<array<string, mixed>>
     */
    public function graph(array $graph, ?Page $page, array $tags): array
    {
        foreach ($this->graph as $hook) {
            $graph = array_values($hook($graph, $page, $tags));
        }

        return $graph;
    }

    public function hasImages(): bool
    {
        return $this->images !== [];
    }

    /**
     * Image URLs for the sitemap, by entry id.
     *
     * @param  list<int>  $entryIds
     * @return array<int, list<string>>
     */
    public function images(array $entryIds): array
    {
        $images = [];
        foreach ($this->images as $hook) {
            foreach ($hook($entryIds) as $id => $urls) {
                foreach (is_iterable($urls) ? $urls : [] as $url) {
                    if (is_string($url) && $url !== '' && is_numeric($id)) {
                        $images[(int) $id][] = $url;
                    }
                }
            }
        }

        return array_map(fn (array $urls): array => array_values(array_unique($urls)), $images);
    }

    /**
     * The hooks' own addresses for the sitemap.
     *
     * @return \Generator<int, array{loc: string, lastmod: string|null}>
     */
    public function urls(): \Generator
    {
        foreach ($this->urls as $hook) {
            foreach ($hook() as $url) {
                $loc = is_array($url) ? ($url['loc'] ?? null) : $url;
                if (! is_string($loc) || $loc === '') {
                    continue;
                }
                $lastmod = is_array($url) ? ($url['lastmod'] ?? null) : null;
                yield ['loc' => $loc, 'lastmod' => $lastmod instanceof \DateTimeInterface ? $lastmod->format(DATE_ATOM) : (is_string($lastmod) && $lastmod !== '' ? $lastmod : null)];
            }
        }
    }
}
