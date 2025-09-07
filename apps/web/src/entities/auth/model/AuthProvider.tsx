import { authApi } from "@/entities/auth";
import { AuthStoreProvider } from "@/entities/auth/model/AuthStoreProvider";
import { FullUserProfile } from "@app/interfaces";
import { FC, PropsWithChildren } from "react";

/**
 * Server component to fetch current auth user
 * adn pass it to AuthStoreProvider.
 */
export const AuthProvider: FC<PropsWithChildren> = async ({
    children,
}) => {
    console.log('AuthProvider')

    let currentUser: FullUserProfile | null;
    try {
        currentUser = (await authApi.getCurrentUser()).fullUserProfile;
    } catch {
        currentUser = null;
    }


    return (
        <AuthStoreProvider currentUser={currentUser}>
            {children}
        </AuthStoreProvider>
    );
}
