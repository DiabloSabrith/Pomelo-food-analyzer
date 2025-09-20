"use server";

import { authApi } from "@/entities/auth";
import { ROUTES } from "@/shared/consts";
import { Permissions, Roles } from "@app/interfaces";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { FC, PropsWithChildren } from "react";

type ProtectedRouteProps = PropsWithChildren<{
    authOnly?: boolean;
    guestOnly?: boolean;
    allowedRoles?: Roles[];
    allowedPermissions?: Permissions[];
}>;

export const ProtectedRoute: FC<ProtectedRouteProps> = async ({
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
        // Save callback URL from header to redirect here after login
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