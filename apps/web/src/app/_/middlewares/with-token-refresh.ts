import { applySetCookie } from "@/app/_/middlewares/apply-set-cookie";
import { API_BASE_URL } from "@/shared/api/api-instanse";
import { NextFetchEvent, NextMiddleware, NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function withTokenRefresh(next: NextMiddleware): NextMiddleware {
    return async (request: NextRequest, event: NextFetchEvent) => {
        try {
            const cookie = request.headers.get('cookie') || '';

            // 1. Check access_token
            if (request.cookies.get('access_token')) {
                // Optimistic, token must be valid, proceed to the requested page
                return next(request, event);

                // Validate token using the API
                // It's very slow, so we use optimistic approach above
                const validateRes = await fetch(`${API_BASE_URL}/auth/validate`, {
                    method : 'POST',
                    headers: { cookie },
                });

                // Token is valid, proceed to the requested page
                if (validateRes.ok) return next(request, event);
            }

            // 2. If we got 401 or no access_token → try to do /refresh
            if (request.cookies.get('refresh_token')) {
                const refreshRes = await fetch(`${API_BASE_URL}/auth/refresh`, {
                    method: 'POST',
                    headers: {cookie},
                });

                // Refresh failed, user is not auth, so getCurrentUser will return 401 (null),
                if (!refreshRes.ok) return next(request, event);

                // We got new tokens, they are in the "set-cookie" header
                const newCookie = refreshRes.headers.get('set-cookie');

                // Proceed to the next middleware
                let response = (await next(request, event)) || NextResponse.next();

                // Pass new cookies to client
                if (newCookie) response.headers.set('set-cookie', newCookie);

                // Apply those cookies to the request
                applySetCookie(request, response);

                return response;
            }

            // No token provided, can't do refresh
            return next(request, event);
        } catch (error) {
            // If any error occurs (server is down, network error, etc.), proceed without auth logic
            console.error('Token refresh/validation middleware error:', error);
            return next(request, event);
        }
    }
}
