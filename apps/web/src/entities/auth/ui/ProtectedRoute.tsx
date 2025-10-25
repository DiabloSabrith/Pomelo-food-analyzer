"use server";

import { authApi } from "@/entities/auth";
import { ROUTES } from "@/shared/consts";
import { PageLoader } from "@/shared/ui/loaders/PageLoader";
import { Permissions, Roles } from "@app/interfaces";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { FC, PropsWithChildren, Suspense } from "react";

type ProtectedRouteProps = PropsWithChildren<{
    /**
     * If true shows children while checking auth/permissions (optimistic rendering preferred for SEO and UX).
     * If false shows loader while checking (pessimistic rendering preferred for security).
     */
    optimistic?: boolean;

    authOnly?: boolean;

    guestOnly?: boolean;

    allowedRoles?: Roles[];

    allowedPermissions?: Permissions[];
}>;

const ProtectedRoute: FC<ProtectedRouteProps> = async ({
    children,
    authOnly,
    guestOnly,
    allowedRoles,
    allowedPermissions
}) => {
    // Get current auth
    const user = await authApi.getCurrentUser();

    // User must be authorized
    if (authOnly && !user) {
        // Save current URL from header to redirect here after login
        const headerList = await headers();
        const redirectUrl = encodeURIComponent(headerList.get("x-url") ?? '');
        return redirect(`${ROUTES.AUTH_LOGIN}?redirect_url=${redirectUrl}`);
    }

    // User must be not authorized
    if (guestOnly && user) {
        return redirect(ROUTES.HOME);
    }

    // TODO: Check roles

    // TODO: Check permissions

    return children;
}

// Wrapper with Suspense for PPR
export default async (props: ProtectedRouteProps) => {
    const isOptimistic = props.optimistic ?? true;
    return (
        <Suspense fallback={isOptimistic ? props.children : <PageLoader />}>
            <ProtectedRoute {...props} />
        </Suspense>
    );
}