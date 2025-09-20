'use server'
import { authApi } from "@/entities/auth";
import { AuthStoreProvider } from "@/entities/auth/model/AuthStoreProvider";
import { FullUserProfile } from "@app/interfaces";
import { FC, PropsWithChildren } from "react";
import { cookies } from "next/headers";

/**
 * Server component to fetch current auth user
 * and pass it to AuthStoreProvider.
 */
export const AuthProvider: FC<PropsWithChildren> = async ({
    children,
}) => {
    // Load initial data for AuthStore
    const currentUser: FullUserProfile | null = (await authApi.getCurrentUser())?.fullUserProfile ?? null;
    const guestId: string | null = (await cookies()).get('guest_id')?.value ?? null;

    return (
        <AuthStoreProvider currentUser={currentUser} guestId={guestId}>
            {children}
        </AuthStoreProvider>
    );
}
