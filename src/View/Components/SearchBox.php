<?php

declare(strict_types=1);

namespace Sunrice\Cms\View\Components;

use Illuminate\Contracts\View\View;
use Illuminate\View\Component;
use Sunrice\Cms\Site\Search as SiteSearch;
use Sunrice\Cms\Support\Locales;

/**
 * A search box with live results, anywhere on the site:
 *
 *     <x-sunrice-cms::search-box />
 *     <x-sunrice-cms::search-box collection="help" placeholder="Search the help" class="header-search" />
 *     <x-sunrice-cms::search-box :live="false" />
 *
 * A plain `role="search"` form to the search page (working without
 * JavaScript) whose input, as one types, lists the first results under
 * it (/search/suggestions, `sunrice-cms.search.suggestions`), with "Did you
 * mean" and a link to all results; a small script and default styles are
 * printed once on the pages that use it. Attributes: `live` (false: no
 * live results), `collection` (handles, or "help,faq": live results from
 * these only), `placeholder`, `label` (the input's label, hidden), `button`
 * (the button's text), `id` (the input's), `name` (q), `value` (what was
 * searched, else ?q=), `delay` (ms, 350), `styles` (false: no default
 * styles), `autofocus`. Other attributes go on the <form>. Classes start
 * `sunrice-search-box`; see the search docs for its hooks.
 *
 * @api
 */
final class SearchBox extends Component
{
    public string $action;

    public string $query;

    public string $inputId;

    public string $locale;

    /** The live results' address, or null when they're off. */
    public ?string $endpoint;

    public ?string $collections;

    public string $placeholder;

    public string $label;

    public string $buttonText;

    /** @param string|list<string>|null $collection */
    public function __construct(
        bool $live = true,
        string|array|null $collection = null,
        ?string $placeholder = null,
        ?string $label = null,
        ?string $button = null,
        ?string $id = null,
        public string $name = SiteSearch::NAME,
        ?string $value = null,
        public int $delay = 350,
        public bool $styles = true,
        public bool $autofocus = false,
    ) {
        $this->locale = Locales::current();
        $this->action = SiteSearch::url($this->locale);
        $this->query = $value !== null ? trim(mb_substr($value, 0, SiteSearch::MAX)) : SiteSearch::queryFrom(request(), $name);
        // sunrice-search, sunrice-search-2 …: one id per box on the page.
        $count = request()->attributes->get('sunrice-cms.search-boxes', 0);
        $count = is_int($count) ? $count + 1 : 1;
        request()->attributes->set('sunrice-cms.search-boxes', $count);
        $this->inputId = $id ?? ($count === 1 ? 'sunrice-search' : 'sunrice-search-'.$count);
        $handles = is_array($collection) ? $collection : explode(',', (string) $collection);
        $handles = array_values(array_filter(array_map(trim(...), array_filter($handles, is_string(...))), fn (string $handle): bool => $handle !== ''));
        $this->collections = $handles === [] ? null : implode(',', $handles);
        $this->endpoint = $live && SiteSearch::enabled() && filter_var(config('sunrice-cms.search.suggestions.enabled', true), FILTER_VALIDATE_BOOL)
            ? SiteSearch::suggestionsUrl() : null;
        $this->placeholder = $placeholder ?? __('sunrice-cms::site.search.placeholder');
        $this->label = $label ?? __('sunrice-cms::site.search.label');
        $this->buttonText = $button ?? __('sunrice-cms::site.search.button');
        $this->delay = max(0, min(2000, $delay));
    }

    public function render(): View
    {
        return view('sunrice-cms::components.search-box');
    }
}
