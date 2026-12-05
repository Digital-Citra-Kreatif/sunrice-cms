{{--
    <x-sunrice-cms::search-box>: a search form with live results (View\Components\SearchBox). Without JavaScript it's a
    plain form to the search page. Hooks: [data-sunrice-search-box] (the live results' address), [data-sunrice-search-input],
    [data-sunrice-search-panel], [data-sunrice-search-results] (role="listbox"), [data-sunrice-search-empty],
    [data-sunrice-search-suggestion], [data-sunrice-search-all], [data-sunrice-search-status]; the form fires sunrice:search.
--}}
<form {{ $attributes->class(['sunrice-search-box', 'sunrice-search-box--live' => $endpoint !== null]) }} method="get" action="{{ $action }}" role="search"
    @if ($endpoint !== null) data-sunrice-search-box="{{ $endpoint }}" data-locale="{{ $locale }}" data-delay="{{ $delay }}" @if ($collections !== null) data-collection="{{ $collections }}" @endif @endif>
    <label class="sunrice-search-box__label sunrice-visually-hidden" for="{{ $inputId }}">{{ $label }}</label>
    <div class="sunrice-search-box__field">
        <input class="sunrice-search-box__input" id="{{ $inputId }}" type="search" name="{{ $name }}" value="{{ $query }}"
            placeholder="{{ $placeholder }}" enterkeyhint="search" autocomplete="off" autocapitalize="none" spellcheck="false" maxlength="100" required
            data-sunrice-search-input @if ($autofocus) autofocus @endif
            @if ($endpoint !== null) role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="{{ $inputId }}-results" @endif>
        <button class="sunrice-search-box__button" type="submit">{{ $buttonText }}</button>
    </div>
    @if ($endpoint !== null)
        <div class="sunrice-search-box__panel" data-sunrice-search-panel hidden>
            <ul class="sunrice-search-box__results" id="{{ $inputId }}-results" role="listbox" aria-label="{{ __('sunrice-cms::site.search.live_label') }}" data-sunrice-search-results></ul>
            <p class="sunrice-search-box__empty" data-sunrice-search-empty hidden></p>
            <a class="sunrice-search-box__suggestion" href="{{ $action }}" data-sunrice-search-suggestion hidden></a>
            <a class="sunrice-search-box__all" href="{{ $action }}" data-sunrice-search-all hidden></a>
        </div>
        <p class="sunrice-search-box__status sunrice-visually-hidden" role="status" aria-live="polite" data-sunrice-search-status></p>
    @endif
    {{ $slot }}
</form>
@if ($styles){{ \Sunrice\Cms\View\Components\SearchAssets::style() }}@endif
@if ($endpoint !== null){{ \Sunrice\Cms\View\Components\SearchAssets::script() }}@endif
