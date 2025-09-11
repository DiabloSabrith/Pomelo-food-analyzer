import { authApi } from "@/entities/auth";
import { AuthStoreProvider } from "@/entities/auth/model/AuthStoreProvider";
import { FC, PropsWithChildren } from "react";

/**
 * Server component to fetch current auth user
 * and pass it to AuthStoreProvider.
 */
export const AuthProvider: FC<PropsWithChildren> = async ({
    children,
}) => {
    // Load initial data for AuthStore
    let currentUser = (await authApi.getCurrentUser())?.fullUserProfile ?? null;

    return (
        <AuthStoreProvider currentUser={currentUser}>
            {children}
        </AuthStoreProvider>
    );
}
