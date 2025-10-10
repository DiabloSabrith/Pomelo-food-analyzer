"use client";
import { subscriptionQueries } from "@/entities/subscription/api/queries";
import { queryClient } from "@/shared/api/query-client";
import { useCallback } from "react";

/**
 * Hook to manually refetch subscription data.
 */
export const useRefetchSubscription = () => {
    return useCallback(refetchQuota, []);
};

export const refetchQuota = () => {
    return queryClient.refetchQueries({
        queryKey: subscriptionQueries.getSubscription().queryKey,
    });
};