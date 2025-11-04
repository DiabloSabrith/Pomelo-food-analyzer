"use client";
import { quotaQueries } from "@/entities/quota/api";
import { queryClient } from "@/shared/api/query-client";
import { useCallback } from "react";

/**
 * Hook to manually refetch quota data.
 */
export const useRefetchQuota = () => {
    return useCallback(refetchQuota, []);
};

export const refetchQuota = () => {
    return queryClient.refetchQueries({
        queryKey: quotaQueries.getQuota().queryKey,
    });
};