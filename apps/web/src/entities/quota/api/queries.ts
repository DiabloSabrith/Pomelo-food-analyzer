import { quotaApi } from "@/entities/quota/api";
import { queryOptions } from "@tanstack/react-query";

export const quotaQueries = {
    getQuota: () => queryOptions({
        queryKey: ['quota'],
        queryFn: quotaApi.getQuota,
        staleTime: 1000 * 60 * 5, // 5 minutes
        retry: false, // Don't retry on 401
    }),
};

