<?php

declare(strict_types=1);

namespace Sunrice\Cms\Site;

use Illuminate\Support\Collection as SupportCollection;
use Illuminate\Support\HtmlString;
use Sunrice\Admin\Media\Media;
use Sunrice\Cms\Models\EntryTranslation;
use Sunrice\Cms\Support\Seo;

/**
 * One search result as the search page, the live results and
 * <x-sunrice-cms::search-results> show it: its title and an excerpt of its
 * text around the words searched (both escaped, the words in <mark>), its
 * collection's name, its address and, when it has one, an image: the
 * field its collection's SEO settings name for the share image, else a
 * field named "image", else its own share image (Search and sharing).
 *
 *     foreach (SearchResult::many($results, $query) as $result)
 *         <a href="{{ $result->url }}">{{ $result->title }}</a> {{ $result->excerpt }}
 *
 * @api
 */
final class SearchResult
{
    /** The thumbnail's width and height, in pixels, for `width`/`height` attributes. */
    public const IMAGE_SIZE = 96;

    public function __construct(
        public readonly EntryTranslation $entry,
        /** The title, with the words searched in <mark>. */
        public readonly HtmlString $title,
        /** Part of the text around the words searched (escaped, words in <mark>); empty when it has none. */
        public readonly HtmlString $excerpt,
        public readonly string $url,
        /** The collection's handle and name in the page's language: "blog", "Blog". */
        public readonly string $collection,
        public readonly string $type,
        public readonly ?Media $image,
    ) {}

    /** The title as plain text. */
    public function plainTitle(): string
    {
        return (string) $this->entry->title;
    }

    /** The image's small copy (Media::thumbnail()), or null. */
    public function thumbnail(): ?string
    {
        return $this->image?->thumbnail();
    }

    /**
     * Results for a page of entries found (Search::entries()), reading the
     * images of all of them at once. Entries without a page are left out.
     *
     * @param  iterable<EntryTranslation>  $entries
     * @return list<self>
     */
    public static function many(iterable $entries, string $query, ?string $locale = null, int $excerptLength = 160): array
    {
        $entries = is_array($entries) ? array_values($entries) : iterator_to_array($entries, false);
        $images = self::images($entries);
        $results = [];
        foreach ($entries as $entry) {
            $url = $entry->url();
            if ($url === null) {
                continue;
            }
            $collection = $entry->entry->collection;
            $results[] = new self(
                $entry,
                SearchWords::highlight((string) $entry->title, $query),
                SearchWords::excerpt($entry->search_text, $query, $excerptLength),
                $url,
                $collection->handle,
                $collection->titleIn($locale),
                $images[$entry->id] ?? null,
            );
        }

        return $results;
    }

    /**
     * Each entry's image, when it has one.
     *
     * @param  list<EntryTranslation>  $entries
     * @return array<int, Media>
     */
    private static function images(array $entries): array
    {
        $found = [];
        $shareImages = [];
        foreach ($entries as $entry) {
            $collection = $entry->entry->collection;
            $values = $entry->values();
            foreach (array_unique(array_filter([$collection->seo_image_field, 'image'])) as $field) {
                $value = $values[$field] ?? null;
                $media = $value instanceof SupportCollection ? $value->first() : $value;
                if ($media instanceof Media && $media->isImage()) {
                    $found[$entry->id] = $media;

                    continue 2;
                }
            }
            $seo = is_array($entry->data) && is_array($entry->data[Seo::KEY] ?? null) ? $entry->data[Seo::KEY] : [];
            if (is_int($seo['image'] ?? null)) {
                $shareImages[$entry->id] = $seo['image'];
            }
        }
        if ($shareImages !== []) {
            $media = Media::query()->whereKey(array_values(array_unique($shareImages)))->get()->keyBy('id');
            foreach ($shareImages as $entryId => $mediaId) {
                $image = $media->get($mediaId);
                if ($image instanceof Media && $image->isImage()) {
                    $found[$entryId] = $image;
                }
            }
        }

        return $found;
    }
}
