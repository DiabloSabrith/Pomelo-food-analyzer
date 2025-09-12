"use client";
import { authApi } from "@/entities/auth";
import { AuthStore } from "@/entities/auth/model/auth-store";
import { AuthStoreContext } from "@/entities/auth/model/auth-store-context";
import { FullUserProfile } from "@app/interfaces";
import { FC, PropsWithChildren, useEffect, useRef } from "react";

type Props = PropsWithChildren<{
    currentUser: FullUserProfile | null;
    shouldRefreshUser: boolean; // True if server got 401 error, and we need to do /refresh
}>;

/**
 * Client component to provide AuthStore.
 */
export const AuthStoreProvider: FC<Props> = ({
    children,
    currentUser,
    shouldRefreshUser
}) => {
    const storeRef = useRef<AuthStore | null>(null);

    // Create store with initial data from the server
    if (!storeRef.current) {
        storeRef.current = new AuthStore(currentUser);
    }

    useEffect(() => {
        // After mount try to load guestId
        storeRef.current?.loadGuestId();

        // If server got 401 error,
        // refresh tokens and refetch user on client
        if (shouldRefreshUser) {
            (async () => {
                await authApi.refresh();
                storeRef.current?.refetchUser();
            })()
        }
    }, []);

    return (
        <AuthStoreContext.Provider value={storeRef.current}>
            {children}
        </AuthStoreContext.Provider>
    );
}
