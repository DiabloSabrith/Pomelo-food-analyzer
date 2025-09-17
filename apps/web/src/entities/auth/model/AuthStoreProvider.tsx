"use client";
import { authApi } from "@/entities/auth";
import { AuthStore } from "@/entities/auth/model/auth-store";
import { AuthStoreContext } from "@/entities/auth/model/auth-store-context";
import { FullUserProfile } from "@app/interfaces";
import { FC, PropsWithChildren, useEffect, useRef } from "react";

type Props = PropsWithChildren<{
    currentUser: FullUserProfile | null;
    shouldRefetchUser: boolean; // True if server got 401 error, and we need to do /refresh
}>;

/**
 * Client component to provide AuthStore.
 */
export const AuthStoreProvider: FC<Props> = ({
    children,
    currentUser,
    shouldRefetchUser
}) => {
    const storeRef = useRef<AuthStore | null>(null);

    // Create store with initial data from the server
    if (!storeRef.current) {
        storeRef.current = new AuthStore(currentUser, shouldRefetchUser);
    }

    useEffect(() => {
        // After mount try to load guestId
        storeRef.current?.loadGuestId();

        // If server got 401 error,
        // refresh tokens and refetch user on client
        // if (shouldRefetchUser) {
        //     (async () => {
        //         await authApi.refresh();
        //         storeRef.current?.refetchUser();
        //     })()
        // }
    }, []);

    return (
        <AuthStoreContext.Provider value={storeRef.current}>
            {children}
        </AuthStoreContext.Provider>
    );
}
