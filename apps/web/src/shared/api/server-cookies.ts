import { isServer } from "@/shared/lib/utils";

/**
 * Get cookies string for server-side requests
 * This function dynamically imports next/headers only when needed
 */
export async function getServerCookies(): Promise<string | null> {
    if (!isServer) return null;

    const { cookies } = await import('next/headers');
    const cookieString = (await cookies()).toString();
    console.log(cookieString)
    return cookieString || null;
}

