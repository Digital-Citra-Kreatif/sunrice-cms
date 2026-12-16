<?php

declare(strict_types=1);

namespace Sunrice\Cms\Site;

use Closure;
use Illuminate\Contracts\Session\Session;
use Illuminate\Http\Request;
use Illuminate\Routing\Router;
use Illuminate\Session\Middleware\StartSession;
use Illuminate\Session\Store;
use Illuminate\Support\Arr;
use Illuminate\Support\Facades\Date;
use Symfony\Component\HttpFoundation\Response;

/**
 * Laravel's StartSession for the site's routes, keeping a session only
 * when the page needs one (`sunrice-cms.site.lazy_sessions`, on by
 * default). A visitor without a session cookie who reads a page (GET or
 * HEAD) gets no stored session and no session or XSRF-TOKEN cookie,
 * unless the page printed the CSRF token (a form, `@csrf`, `csrf_token()`,
 * a kept page's form filled in by CsrfTokenReplacer), something was put
 * or flashed in the session, or they're signed in.
 *
 * For GET and HEAD requests that already carry a session cookie, this
 * middleware avoids overwriting concurrent session writes (such as
 * intended redirect URLs or flash data saved by another in-flight
 * request):
 * - brand-new, expired, or regenerated sessions save normally;
 * - existing sessions with nothing to persist (and no flash to age or
 *   lifetime touch due) skip saving altogether;
 * - existing sessions with changes reload the latest session from
 *   storage, apply only this request's diff (preserving concurrent writes
 *   and concurrent flash data), and save the merged state.
 *
 * So a page without a form writes nothing (no sessions row with the
 * `database` driver) and sets no cookie, and a CDN may keep it.
 *
 * @internal
 */
final class StartSessionWhenNeeded extends StartSession
{
    /** The middleware group the site's routes run in instead of `sunrice-cms.site.middleware`. */
    public const GROUP = 'sunrice-cms.site';

    /** What every new session has, so it doesn't make one needed. */
    private const BOOTSTRAP = ['_token' => true, '_previous' => true, '_flash' => true];

    /** Internal timestamp used to refresh session lifetime when unchanged GETs skip saving. */
    private const TOUCHED_KEY = '_sunrice_session_touched';

    /**
     * Defines the site's middleware group: the given middleware (and the
     * groups it names), with this in place of StartSession when
     * `sunrice-cms.site.lazy_sessions` is on. Done when a route is first
     * matched, so the app's middleware groups are known (they are set when
     * the HTTP kernel is made, and not at all for console commands such as
     * route:cache).
     *
     * @param  list<string>  $middleware
     */
    public static function register(Router $router, array $middleware): void
    {
        $router->matched(function () use ($router, $middleware): void {
            if ($router->hasMiddlewareGroup(self::GROUP)) {
                return;
            }
            $lazy = config('sunrice-cms.site.lazy_sessions', true) !== false;
            $resolved = [];
            foreach ($router->resolveMiddleware($middleware) as $name) {
                if (is_string($name)) {
                    $resolved[] = $lazy && $name === StartSession::class ? self::class : $name;
                }
            }
            $router->middlewareGroup(self::GROUP, $resolved);
        });
    }

    /**
     * @param  Session  $session
     */
    protected function handleStatefulRequest(Request $request, $session, Closure $next): mixed
    {
        if (! in_array($request->method(), ['GET', 'HEAD'], true)) {
            return parent::handleStatefulRequest($request, $session, $next);
        }

        if (! $request->cookies->has($session->getName())) {
            return $this->handleWithoutCookie($request, $session, $next);
        }

        return $this->handleWithCookie($request, $session, $next);
    }

    private function handleWithoutCookie(Request $request, Session $session, Closure $next): mixed
    {
        $request->setLaravelSession($this->startSession($request, $session));
        $this->collectGarbage($session);

        $response = $next($request);

        if (! $this->needed($request, $session, $response)) {
            if ($response instanceof Response) {
                $config = $this->manager->getSessionConfig();
                $response->headers->removeCookie('XSRF-TOKEN', is_string($config['path'] ?? null) ? $config['path'] : '/', is_string($config['domain'] ?? null) ? $config['domain'] : null);
            }

            return $response;
        }
        $this->storeCurrentUrl($request, $session);
        $session->put(self::TOUCHED_KEY, Date::now()->getTimestamp());
        if ($response instanceof Response) {
            $this->addCookieToResponse($response, $session);
        }
        $this->saveSession($request);

        return $response;
    }

    private function handleWithCookie(Request $request, Session $session, Closure $next): mixed
    {
        $cookieId = $request->cookies->get($session->getName());
        $request->setLaravelSession($this->startSession($request, $session));
        $this->collectGarbage($session);

        $beforeId = $session->getId();
        // Every saved Laravel session carries `_flash` (written by Store::ageFlashData()).
        // Missing `_flash` with an existing cookie means the session expired or did not exist.
        $isNew = ! is_string($cookieId) || $cookieId === '' || $beforeId !== $cookieId || ! $session->has('_flash');
        $before = $session->all();

        $response = $next($request);

        if ($request->isPrecognitive()) {
            return $response;
        }

        $this->storeCurrentUrl($request, $session);

        if ($isNew || $session->getId() !== $beforeId) {
            $session->put(self::TOUCHED_KEY, Date::now()->getTimestamp());
            if ($response instanceof Response) {
                $this->addCookieToResponse($response, $session);
            }
            $this->saveSession($request);

            return $response;
        }

        $after = $session->all();
        [$put, $forget, $newFlashKeys] = self::persistentDiff($before, $after);
        $beforeFlashOld = self::stringList(Arr::get($before, '_flash.old', []));
        $isBackground = $request->isMethod('HEAD') || $request->ajax() || $request->prefetch() || $request->expectsJson();
        $shouldAgeFlash = ! $isBackground && $beforeFlashOld !== [];
        $needsTouch = $this->needsTouch($before, $isBackground);

        if ($put === [] && $forget === [] && $newFlashKeys === [] && ! $shouldAgeFlash && ! $needsTouch) {
            return $response;
        }

        // Reload the latest session from storage so concurrent writes made while this
        // request ran are preserved when applying only this request's own changes.
        $session->flush();
        $session->setId($beforeId);
        $this->startSession($request, $session);

        // If the session was invalidated or expired concurrently, do not resurrect it.
        if (! $session->has('_flash')) {
            return $response;
        }

        $freshOld = self::stringList($session->get('_flash.old', []));
        if ($freshOld !== []) {
            $keep = $isBackground ? $freshOld : array_values(array_diff($freshOld, $beforeFlashOld));
            if ($keep !== [] && $session instanceof Store) {
                $session->keep($keep);
            }
        }

        foreach ($forget as $path) {
            $session->forget($path);
        }

        foreach ($put as $path => $value) {
            $session->put($path, $value);
        }

        foreach ($newFlashKeys as $key) {
            $session->flash($key, Arr::get($after, $key));
        }

        $session->put(self::TOUCHED_KEY, Date::now()->getTimestamp());

        if ($response instanceof Response) {
            $this->addCookieToResponse($response, $session);
        }
        $this->saveSession($request);

        return $response;
    }

    /** Whether the visitor needs the session kept: the page printed its CSRF token, it holds data, or they're signed in. */
    private function needed(Request $request, Session $session, mixed $response): bool
    {
        if (array_diff_key($session->all(), self::BOOTSTRAP) !== [] || $request->user() !== null) {
            return true;
        }
        $token = $session->token();
        $content = $response instanceof Response ? $response->getContent() : false;

        return $token !== '' && is_string($content) && str_contains($content, $token);
    }

    /**
     * Whether an otherwise unchanged session should still be saved to refresh
     * its server-side lifetime and cookie expiry so a visitor who only browses
     * is not signed out early.
     *
     * @param  array<array-key, mixed>  $before
     */
    private function needsTouch(array $before, bool $isBackground): bool
    {
        $touched = $before[self::TOUCHED_KEY] ?? null;
        if (! is_int($touched)) {
            return ! $isBackground;
        }

        $lifetimeSeconds = max(60, $this->getSessionLifetimeInSeconds());
        $interval = max(1, intdiv($lifetimeSeconds, 4));

        return (Date::now()->getTimestamp() - $touched) >= $interval;
    }

    /**
     * @param  array<array-key, mixed>  $before
     * @param  array<array-key, mixed>  $after
     * @return array{0: array<string, mixed>, 1: list<string>, 2: list<string>}
     */
    private static function persistentDiff(array $before, array $after): array
    {
        $beforeFlashOld = self::stringList(Arr::get($before, '_flash.old', []));
        $beforeFlashNew = self::stringList(Arr::get($before, '_flash.new', []));
        $afterFlashOld = self::stringList(Arr::get($after, '_flash.old', []));
        $afterFlashNew = self::stringList(Arr::get($after, '_flash.new', []));

        // Keys written with session()->now() appear in `_flash.old` only and are not meant to persist.
        $nowKeys = array_values(array_diff($afterFlashOld, $beforeFlashOld, $afterFlashNew));
        $newFlashKeys = array_values(array_diff($afterFlashNew, $beforeFlashNew));

        $beforeClean = $before;
        $afterClean = $after;
        unset($beforeClean['_flash'], $afterClean['_flash'], $beforeClean[self::TOUCHED_KEY], $afterClean[self::TOUCHED_KEY]);

        foreach ($nowKeys as $nowKey) {
            if (Arr::has($beforeClean, $nowKey)) {
                Arr::set($afterClean, $nowKey, Arr::get($beforeClean, $nowKey));
            } else {
                Arr::forget($afterClean, $nowKey);
                self::pruneEmptyParents($afterClean, $beforeClean, $nowKey);
            }
        }

        [$put, $forget] = self::diff($beforeClean, $afterClean);

        return [$put, $forget, $newFlashKeys];
    }

    /**
     * @param  array<array-key, mixed>  $before
     * @param  array<array-key, mixed>  $after
     * @return array{0: array<string, mixed>, 1: list<string>}
     */
    private static function diff(array $before, array $after, string $prefix = ''): array
    {
        $put = [];
        $forget = [];

        foreach ($after as $key => $afterVal) {
            $path = $prefix === '' ? (string) $key : $prefix.'.'.$key;
            if (! array_key_exists($key, $before)) {
                $put[$path] = $afterVal;

                continue;
            }

            $beforeVal = $before[$key];
            if (self::sameValue($beforeVal, $afterVal)) {
                continue;
            }

            if (is_array($beforeVal) && is_array($afterVal)
                && ($beforeVal === [] || ! array_is_list($beforeVal))
                && ($afterVal === [] || ! array_is_list($afterVal))) {
                [$childPut, $childForget] = self::diff($beforeVal, $afterVal, $path);
                $put = [...$put, ...$childPut];
                $forget = [...$forget, ...$childForget];

                continue;
            }

            $put[$path] = $afterVal;
        }

        foreach ($before as $key => $_) {
            if (! array_key_exists($key, $after)) {
                $forget[] = $prefix === '' ? (string) $key : $prefix.'.'.$key;
            }
        }

        return [$put, $forget];
    }

    /**
     * @param  array<array-key, mixed>  $after
     * @param  array<array-key, mixed>  $before
     */
    private static function pruneEmptyParents(array &$after, array $before, string $key): void
    {
        while (($dot = strrpos($key, '.')) !== false) {
            $key = substr($key, 0, $dot);
            if (Arr::get($after, $key) === [] && ! Arr::has($before, $key)) {
                Arr::forget($after, $key);
            } else {
                break;
            }
        }
    }

    private static function sameValue(mixed $a, mixed $b): bool
    {
        if (is_object($a) && is_object($b)) {
            return serialize($a) === serialize($b);
        }

        return $a === $b;
    }

    /** @return list<string> */
    private static function stringList(mixed $value): array
    {
        return is_array($value) ? array_values(array_filter($value, is_string(...))) : [];
    }
}
