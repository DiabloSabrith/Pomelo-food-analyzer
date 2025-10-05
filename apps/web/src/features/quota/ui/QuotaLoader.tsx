'use client';
import { useAuthStore } from "@/entities/auth";
import { useQuota, useRefetchQuota } from "@/entities/quota";
import { FC, PropsWithChildren, useEffect, useRef } from "react";
import { observer } from "mobx-react-lite";

/**
 * Component that listens for changes in authentication state (guestId and userId)
 * and triggers a quota refetch when these values change.
 */
export const QuotaLoader: FC<PropsWithChildren> = observer(({ children }) => {
    const authStore = useAuthStore();
    const refetchQuota = useRefetchQuota();

    const guestId = authStore.guestId;
    const userId = authStore.user?.id ?? null;

    // Store previous values to detect changes
    const prevGuestId = useRef<string>(null);
    const prevUserId = useRef<string>(null);
    const isFirstRender = useRef(true);

    useEffect(() => {
        // Skip first render
        if (isFirstRender.current) {
            isFirstRender.current = false;
            prevGuestId.current = guestId;
            prevUserId.current = userId;
            return;
        }

        const guestChanged = prevGuestId.current !== guestId;
        const userChanged = prevUserId.current !== userId;

        // Refetch quota if guestId or userId changed
        if (guestChanged || userChanged) {
            refetchQuota();
        }

        prevGuestId.current = guestId;
        prevUserId.current = userId;
    }, [guestId, userId, refetchQuota]);

    return children;
});
