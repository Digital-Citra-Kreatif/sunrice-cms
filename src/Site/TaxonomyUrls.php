<?php

declare(strict_types=1);

namespace Sunrice\Cms\Site;

use Closure;
use Sunrice\Cms\Models\Taxonomy;
use Sunrice\Cms\Models\TermTranslation;

/**
 * The addresses plugins claim for taxonomies' pages
 * (Cms::taxonomyUrlUsing()), usually in a service provider's boot();
 * kept for the life of the app. A claimed address is the only one of the
 * page: links, canonicals, hreflang and the sitemap use it, and the
 * CMS's own addresses of the page redirect there (SiteController).
 *
 * @internal
 */
final class TaxonomyUrls
{
    /** @var list<Closure(Taxonomy, ?TermTranslation, string): ?string> */
    private array $hooks = [];

    /** Set while a hook runs: its own calls to Site::termUrl() or indexUrl() get the CMS's addresses, not another claim. */
    private bool $claiming = false;

    /** @param Closure(Taxonomy, ?TermTranslation, string): ?string $hook */
    public function using(Closure $hook): void
    {
        $this->hooks[] = $hook;
    }

    public function any(): bool
    {
        return $this->hooks !== [];
    }

    /**
     * The address a hook claims for a term's page in a language (a term
     * null: the taxonomy's index pages), as a full URL; the first hook
     * that returns one wins. Null: the CMS's own addresses stay.
     */
    public function claimed(Taxonomy $taxonomy, ?TermTranslation $term, string $locale): ?string
    {
        if ($this->hooks === [] || $this->claiming) {
            return null;
        }
        $this->claiming = true;
        // The hook sees the term's shared page, not the collection's one shown.
        $scope = $term?->scope;
        $term?->in(null);
        try {
            foreach ($this->hooks as $hook) {
                $url = $hook($taxonomy, $term, $locale);
                if (is_string($url) && $url !== '') {
                    return url($url);
                }
            }

            return null;
        } finally {
            $term?->in($scope);
            $this->claiming = false;
        }
    }
}
