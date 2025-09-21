import { NextFetchEvent, NextMiddleware, NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Provide x-url header to get current url in the server components.
 */
export function withUrl(next: NextMiddleware): NextMiddleware {
    return async (request: NextRequest, event: NextFetchEvent) => {
        request.headers.set("x-url", request.nextUrl.toString());
        return next(request, event);
    }
}