import { NextFetchEvent, NextMiddleware, NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Provide x-url header to get current url in the server components.
 */
export function withUrl(next: NextMiddleware): NextMiddleware {
    return async (request: NextRequest, event: NextFetchEvent) => {
        const host = request.headers.get('x-forwarded-host') ||
            request.headers.get('host') ||
            request.nextUrl.host;

        const protocol = request.headers.get('x-forwarded-proto') ||
            request.nextUrl.protocol.replace(':', '') ||
            'https';

        const pathname = request.nextUrl.pathname;
        const search = request.nextUrl.search;
        const realUrl = `${protocol}://${host}${pathname}${search}`;
        console.log(realUrl)
        request.headers.set("x-url", realUrl);

        return next(request, event);
    }
}