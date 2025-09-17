import { API_BASE_URL } from "@/shared/api/api-instanse";
import { ROUTES } from "@/shared/consts";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export const config = {
    // matcher: ["/((?!_next|api|static|favicon.ico).*)"], // защищаем всё, кроме API, статики и favicon
    matcher: ["/profile"],
};

export async function middleware(req: NextRequest) {
    const url = req.nextUrl.clone();
    const cookie = req.headers.get('cookie') || '';

    // 1. Check access_token using /auth/validate
    const validateRes = await fetch(`${API_BASE_URL}/auth/validate`, {
        method: 'POST',
        headers: { cookie },
    });

    // Token is valid, proceed to the requested page
    if (validateRes.ok) return NextResponse.next();

    // 2. If we got 401 → try to do /refresh
    const refreshRes = await fetch(`${API_BASE_URL}/auth/refresh`, {
        method: 'POST',
        headers: { cookie },
    });

    // Refresh failed, getCurrentUser will return 401 (null),
    if (!refreshRes.ok) return NextResponse.next();

    // We got new tokens, they are in the "set-cookie" header
    const newCookie = refreshRes.headers.get('set-cookie');
    const response = NextResponse.next();

    // Pass new cookies to client
    if (newCookie) response.headers.set('set-cookie', newCookie);

    return response;
}