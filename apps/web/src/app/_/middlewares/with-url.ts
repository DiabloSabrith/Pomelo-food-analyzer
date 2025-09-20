import { NextFetchEvent, NextMiddleware, NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Provide x-url header to get current url in the server components.
 */
export function withUrl(next: NextMiddleware): NextMiddleware {
    return async (request: NextRequest, event: NextFetchEvent) => {
        const url = request.nextUrl.clone().toString();
        const headers = new Headers(request.headers);
        headers.set("x-url", url);
        return NextResponse.next({ headers });
    }
}

