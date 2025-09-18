import { applySetCookie } from "@/app/_/middlewares/apply-set-cookie";
import { API_BASE_URL } from "@/shared/api/api-instanse";
import { NextFetchEvent, NextMiddleware, NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function withTokenRefresh(next: NextMiddleware): NextMiddleware {
    return async (request: NextRequest, event: NextFetchEvent) => {
        console.log('with token refresh triggered')
        const url = request.nextUrl.clone();
        const cookie = request.headers.get('cookie') || '';

        // 1. Check access_token using /auth/validate
        if (request.cookies.get('access_token')) {
            const validateRes = await fetch(`${API_BASE_URL}/auth/validate`, {
                method : 'POST',
                headers: { cookie },
            });

            // Token is valid, proceed to the requested page
            if (validateRes.ok) return next(request, event);
        }

        // 2. If we got 401 → try to do /refresh
        if (request.cookies.get('refresh_token')) {
            const refreshRes = await fetch(`${API_BASE_URL}/auth/refresh`, {
                method: 'POST',
                headers: {cookie},
            });

            // Refresh failed, user is not auth, so getCurrentUser will return 401 (null),
            if (!refreshRes.ok) return next(request, event);

            // We got new tokens, they are in the "set-cookie" header
            const newCookie = refreshRes.headers.get('set-cookie');

            // Pass new cookies to client
            const response = NextResponse.next();
            if (newCookie) response.headers.set('set-cookie', newCookie);

            // Apply those cookies to the request
            applySetCookie(request, response);
            return response;
        }

        // No token provided, can't do refresh
        return next(request, event);
    }
}

