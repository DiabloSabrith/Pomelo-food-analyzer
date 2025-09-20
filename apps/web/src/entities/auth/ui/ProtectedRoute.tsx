"use server";

import { authApi } from "@/entities/auth";
import { ROUTES } from "@/shared/consts";
import { Permissions, Roles } from "@app/interfaces";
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
        return redirect(ROUTES.AUTH_LOGIN);
    }

    // User must be not authorized
    if (guestOnly && user) {
        return redirect(ROUTES.HOME);
    }

    // TODO: Check roles

    // TODO: Check permissions

    return children;
}