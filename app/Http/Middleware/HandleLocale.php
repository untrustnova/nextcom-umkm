<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\View;
use Symfony\Component\HttpFoundation\Response;

class HandleLocale
{
    /**
     * Supported application locales, prioritized with Indonesian as default.
     *
     * @var list<string>
     */
    public const SUPPORTED_LOCALES = ['id', 'en'];

    public const DEFAULT_LOCALE = 'id';

    /**
     * Handle an incoming request.
     *
     * @param  Closure(Request): (Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $requestedLocale = $request->cookie('locale');
        $locale = is_string($requestedLocale) && in_array($requestedLocale, self::SUPPORTED_LOCALES, true)
            ? $requestedLocale
            : self::DEFAULT_LOCALE;

        app()->setLocale($locale);
        View::share('locale', $locale);

        return $next($request);
    }
}
