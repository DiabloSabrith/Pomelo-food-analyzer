"use client";
import { AuthStore } from "./auth-store";
import { AuthStoreContext } from "@/entities/auth/model/auth-store-context";
import { FullUserProfile } from "@app/interfaces";
import { FC, PropsWithChildren, useEffect, useRef } from "react";

type Props = PropsWithChildren<{
    currentUser: FullUserProfile | null;
    guestId: string | null;
    useClientUserFetch?: boolean;
}>;

/**
 * Client component to provide AuthStore.
 */
export const AuthStoreProvider: FC<Props> = ({
    children,
    currentUser,
    guestId,
    useClientUserFetch,
}) => {
    const storeRef = useRef<AuthStore | null>(null);

    // Create store with initial data from the server
    if (!storeRef.current) {
        storeRef.current = new AuthStore(currentUser, guestId);
        storeRef.current.isLoading = !!useClientUserFetch;
    }

    useEffect(() => {
        // After mount try to load guestId
        storeRef.current?.loadGuestId();

        // After mount try to load current user
        // only if useClientUserFetch is true
        // (It's useful for STATIC routes when we can't load user on the server)
        if (useClientUserFetch) storeRef.current?.refetchUser();
    }, []);

    return (
        <AuthStoreContext.Provider value={storeRef.current}>
            {children}
        </AuthStoreContext.Provider>
    );
}
