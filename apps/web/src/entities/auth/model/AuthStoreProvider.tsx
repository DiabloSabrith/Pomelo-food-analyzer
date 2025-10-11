"use client";
import { AuthStore } from "./auth-store";
import { AuthStoreContext } from "@/entities/auth/model/auth-store-context";
import { FullUserProfile } from "@app/interfaces";
import { FC, PropsWithChildren, useEffect, useRef } from "react";

type Props = PropsWithChildren<{
    currentUser: FullUserProfile | null;
    guestId: string | null;
}>;

/**
 * Client component to provide AuthStore.
 */
export const AuthStoreProvider: FC<Props> = ({
    children,
    currentUser,
    guestId,
}) => {
    const storeRef = useRef<AuthStore | null>(null);
    console.log(currentUser)

    // Create store with initial data from the server
    if (!storeRef.current) {
        storeRef.current = new AuthStore(currentUser, guestId);
    }

    useEffect(() => {
        // After mount try to load guestId
        storeRef.current?.loadGuestId();
    }, []);

    return (
        <AuthStoreContext.Provider value={storeRef.current}>
            {children}
        </AuthStoreContext.Provider>
    );
}
