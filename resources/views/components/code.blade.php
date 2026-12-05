{{--
    Settings → Site code, as is: <x-sunrice-cms::code place="head" /> before </head>,
    place="body-start" after <body>, place="body-end" before </body>.
    Its <script> and <style> tags get the request's CSP nonce, when there is one (SiteCsp::withNonce()).
    At body-end, also the floating WhatsApp button when Settings → Site → WhatsApp shows it on every page (and the
    page has no floating one of its own): whether or not site code is on (SUNRICE_SITE_CODE).
--}}
@props(['place' => 'head'])
{!! \Sunrice\Cms\Site\SiteCsp::withNonce(app(\Sunrice\Cms\Settings\CodeSettings::class)->at($place)) !!}
@if ($place === 'body-end' && request()->attributes->get(\Sunrice\Cms\View\Components\WhatsApp::FLOATING_SHOWN) !== true && app(\Sunrice\Cms\Site\WhatsApp::class)->floatingEverywhere())
<x-sunrice-cms::whatsapp variant="floating" />
@endif
