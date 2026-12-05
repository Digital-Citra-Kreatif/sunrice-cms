/*
 * Sunrice CMS: live results under <x-sunrice-cms::search-box>. Printed once on the pages that
 * use the component (with the page's CSP nonce); no dependencies, no build.
 *
 * As one types (2 characters or more), after a pause (data-delay, 350ms), it asks the form's
 * data-sunrice-search-box address (/search/suggestions) and shows the first results (the
 * server's markup: sunrice-cms::search-suggestions, escaped there), "Did you mean …" when
 * nothing matches, and a link to all results. A newer keystroke cancels the request before.
 * The input is a combobox over the listbox: ↓/↑ move through the results, Enter opens the one
 * chosen (else the form searches), Esc closes them. Screen readers hear the count through the
 * role="status" element. Fires `sunrice:search` on the form ({ query, count, suggestion }).
 *
 * window.SunriceSearchBox.init(form) sets up a box added later.
 */
(function (window, document) {
    'use strict';

    var MIN = 2;

    function init(form) {
        if (!form || form.sunriceSearchBox) return;
        var input = form.querySelector('[data-sunrice-search-input]');
        var panel = form.querySelector('[data-sunrice-search-panel]');
        var list = form.querySelector('[data-sunrice-search-results]');
        if (!input || !panel || !list) return;
        var status = form.querySelector('[data-sunrice-search-status]');
        var empty = form.querySelector('[data-sunrice-search-empty]');
        var suggestion = form.querySelector('[data-sunrice-search-suggestion]');
        var all = form.querySelector('[data-sunrice-search-all]');
        var delay = parseInt(form.getAttribute('data-delay') || '', 10);
        if (!(delay >= 0)) delay = 350;

        var timer = null;
        var pending = null;
        var revision = 0;
        var shown = '';
        var active = -1;
        var state = { query: '', count: 0, suggestion: null };
        form.sunriceSearchBox = state;

        function options() {
            return Array.prototype.slice.call(list.querySelectorAll('[role="option"]'));
        }

        function open(isOpen) {
            panel.hidden = !isOpen;
            input.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
            if (!isOpen) choose(-1);
        }

        function choose(index) {
            var items = options();
            active = index;
            items.forEach(function (item, i) {
                item.setAttribute('aria-selected', i === index ? 'true' : 'false');
                if (i === index) item.classList.add('is-active'); else item.classList.remove('is-active');
            });
            if (index >= 0 && items[index]) {
                input.setAttribute('aria-activedescendant', items[index].id);
                if (items[index].scrollIntoView) items[index].scrollIntoView({ block: 'nearest' });
            } else {
                input.removeAttribute('aria-activedescendant');
            }
        }

        function cancel() {
            clearTimeout(timer);
            if (pending) pending.abort();
            pending = null;
            revision++;
        }

        function reset() {
            cancel();
            shown = '';
            list.innerHTML = '';
            open(false);
            if (status) status.textContent = '';
        }

        function show(query, data) {
            shown = query;
            state.query = query;
            state.count = data.count || 0;
            state.suggestion = data.suggestion || null;
            // Markup from the site's own view (sunrice-cms::search-suggestions), escaped by the server.
            list.innerHTML = data.html || '';
            options().forEach(function (item, i) {
                if (!item.id) item.id = input.id + '-option-' + i;
                item.setAttribute('aria-selected', 'false');
            });
            list.hidden = options().length === 0;
            if (empty) {
                empty.hidden = state.count > 0;
                empty.textContent = data.message || '';
            }
            if (suggestion) {
                suggestion.hidden = !state.suggestion;
                if (state.suggestion) {
                    suggestion.textContent = data.suggestion_message || state.suggestion;
                    suggestion.setAttribute('href', data.suggestion_url || '#');
                }
            }
            if (all) {
                all.hidden = !data.url || state.count === 0;
                if (data.url) all.setAttribute('href', data.url);
                all.textContent = data.more || '';
            }
            if (status) status.textContent = [data.message, state.suggestion ? data.suggestion_message : ''].filter(Boolean).join(' ');
            open(true);
            form.dispatchEvent(new window.CustomEvent('sunrice:search', { bubbles: true, detail: { query: query, count: state.count, suggestion: state.suggestion } }));
        }

        function search() {
            var query = input.value.trim();
            cancel();
            if (query.length < MIN) {
                reset();
                return;
            }
            if (query === shown) {
                open(options().length > 0 || state.count === 0);
                return;
            }
            var current = revision;
            timer = setTimeout(function () {
                var endpoint = new window.URL(form.getAttribute('data-sunrice-search-box'), window.location.href);
                endpoint.searchParams.set('q', query);
                if (form.getAttribute('data-locale')) endpoint.searchParams.set('locale', form.getAttribute('data-locale'));
                if (form.getAttribute('data-collection')) endpoint.searchParams.set('collection', form.getAttribute('data-collection'));
                pending = typeof window.AbortController === 'function' ? new window.AbortController() : null;
                window.fetch(endpoint.href, { headers: { Accept: 'application/json' }, credentials: 'same-origin', signal: pending ? pending.signal : undefined })
                    .then(function (response) {
                        if (!response.ok) throw new Error('Search unavailable');
                        return response.json();
                    })
                    .then(function (data) {
                        // Only the answer to what's typed now.
                        if (current !== revision || input.value.trim() !== query) return;
                        pending = null;
                        show(query, data);
                    })
                    .catch(function () {});
            }, delay);
        }

        input.addEventListener('input', function (event) {
            if (event.isComposing) return;
            search();
        });
        input.addEventListener('compositionend', search);
        input.addEventListener('focus', function () {
            // Back in the box: the cursor at the end of what was typed, and its results again.
            var length = input.value.length;
            if (length && input.selectionStart === 0 && input.selectionEnd === 0 && input.setSelectionRange) {
                try { input.setSelectionRange(length, length); } catch (e) { /* not every type allows it */ }
            }
            if (shown && shown === input.value.trim()) open(true);
        });
        input.addEventListener('keydown', function (event) {
            var items = options();
            if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
                if (panel.hidden) {
                    if (!shown) return;
                    open(true);
                }
                if (!items.length) return;
                event.preventDefault();
                var step = event.key === 'ArrowDown' ? 1 : -1;
                var next = active + step;
                if (next >= items.length) next = -1;
                if (next < -1) next = items.length - 1;
                choose(next);
            } else if (event.key === 'Enter') {
                if (!panel.hidden && active >= 0 && items[active]) {
                    var url = items[active].getAttribute('data-url');
                    if (url) {
                        event.preventDefault();
                        window.location.assign(url);
                    }
                }
            } else if (event.key === 'Escape') {
                if (!panel.hidden) {
                    event.preventDefault();
                    open(false);
                }
            }
        });
        form.addEventListener('focusout', function (event) {
            var next = event.relatedTarget;
            if (!next || !form.contains(next)) open(false);
        });
        form.addEventListener('submit', function () {
            cancel();
            open(false);
        });
    }

    function start() {
        Array.prototype.forEach.call(document.querySelectorAll('[data-sunrice-search-box]'), init);
    }

    window.SunriceSearchBox = { init: init };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})(window, document);
