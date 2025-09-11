"use client";
import { AuthStore } from "@/entities/auth/model/auth-store";
import { AuthStoreContext } from "@/entities/auth/model/auth-store-context";
import { FullUserProfile } from "@app/interfaces";
import { FC, PropsWithChildren, useEffect, useRef } from "react";

type Props = PropsWithChildren<{
    currentUser: FullUserProfile | null;
}>;

/**
 * Client component to provide AuthStore.
 */
export const AuthStoreProvider: FC<Props> = ({
    children,
    currentUser,
}) => {
    const storeRef = useRef<AuthStore | null>(null);

    // Create store with initial data from server
    if (!storeRef.current) {
        storeRef.current = new AuthStore(currentUser);
    }

    // After mount try to load guestId
    useEffect(() => {
        storeRef.current?.loadGuestId();
        storeRef.current?.refetchUser();
    }, []);

    return (
        <AuthStoreContext.Provider value={storeRef.current}>
            {children}
        </AuthStoreContext.Provider>
    );
}
