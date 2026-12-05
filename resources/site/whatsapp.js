/*
 * <x-sunrice-cms::whatsapp>: fills what a kept page can't know in the visitor's browser (the query
 * parameters kept in {url}, {query.NAME}, the document's title on an app's own page) and rebuilds the
 * link when a `sunrice:whatsapp` event gives new placeholder values ({detail: {values: {...}}}).
 * Printed inline once per page (with the CSP nonce); no dependencies, nothing sent anywhere.
 */
(function (window, document) {
    'use strict';
    if (window.SunriceWhatsApp) return;
    var PLACEHOLDER = /\{([a-z][a-z0-9_]*(?:\.[A-Za-z0-9_\-]+)?)\}/g;
    var extra = typeof WeakMap === 'function' ? new WeakMap() : null;

    // As WhatsApp::fill(): a line whose placeholders are all empty goes; on a line with some empty, the empty
    // brackets, dangling dashes and double spaces they leave go too. Lines without placeholders stay as written.
    function fill(template, values) {
        var lines = [];
        String(template || '').split(/\r\n|\r|\n/).forEach(function (line) {
            var used = 0;
            var empty = 0;
            var filled = line.replace(PLACEHOLDER, function (match, name) {
                var value = values && Object.prototype.hasOwnProperty.call(values, name) ? values[name] : null;
                value = value === null || value === undefined ? '' : String(value).trim();
                used++;
                if (value === '') empty++;
                return value;
            });
            if (used > 0 && used === empty) return;
            if (empty > 0) {
                filled = filled.replace(/\(\s*\)|\[\s*\]/g, '').replace(/[ \t]{2,}/g, ' ').replace(/\s+([,.;:!?)])/g, '$1')
                    .replace(/\s+[—–·|-]+\s*$/, '').replace(/^\s*[—–·|-]+\s+/, '');
            }
            lines.push(filled.trim());
        });
        return lines.join('\n').replace(/\n{3,}/g, '\n\n').trim();
    }

    function config(link) {
        try {
            return JSON.parse(link.getAttribute('data-sunrice-whatsapp') || 'null');
        } catch (error) {
            return null;
        }
    }

    function build(link, search) {
        var data = config(link);
        if (!data || !/^\d{8,15}$/.test(String(data.phone))) return null;
        var values = Object.assign({}, data.values || {}, (extra && extra.get(link)) || link.__sunriceWhatsApp || {});
        var params = new URLSearchParams(search === undefined ? window.location.search : search);
        var names = Array.isArray(data.query) ? data.query : [];
        names.forEach(function (name) {
            var value = params.get(name);
            if (value !== null && value !== '') values['query.' + name] = value;
        });
        if (names.length && values.url) {
            try {
                var url = new URL(values.url, window.location.href);
                names.forEach(function (name) {
                    var value = params.get(name);
                    if (value !== null && value !== '') url.searchParams.set(name, value);
                });
                values.url = url.href;
            } catch (error) {}
        }
        if (data.documentTitle && !values.title) values.title = document.title;
        var text = fill(data.message, values);
        var href = 'https://wa.me/' + data.phone + (text ? '?text=' + encodeURIComponent(text) : '');
        if (link.getAttribute('href') !== href) link.setAttribute('href', href);
        return href;
    }

    function update(link, values) {
        var current = (extra && extra.get(link)) || link.__sunriceWhatsApp || {};
        var next = Object.assign({}, current, values || {});
        if (extra) extra.set(link, next); else link.__sunriceWhatsApp = next;
        return build(link);
    }

    function init(root) {
        (root || document).querySelectorAll('[data-sunrice-whatsapp]').forEach(function (link) {
            if (link.__sunriceWhatsAppReady) return;
            link.__sunriceWhatsAppReady = true;
            link.addEventListener('sunrice:whatsapp', function (event) {
                update(link, event.detail && event.detail.values);
            });
            build(link);
        });
    }

    window.SunriceWhatsApp = { fill: fill, build: build, update: update, init: init };
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function () { init(document); });
    } else {
        init(document);
    }
})(window, document);
