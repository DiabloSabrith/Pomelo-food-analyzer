import { subscriptionApi } from "@/entities/subscription";
import { queryOptions } from "@tanstack/react-query";

export const subscriptionQueries = {
    getSubscription: () => queryOptions({
        queryKey: ['subscription'],
        queryFn: subscriptionApi.getQuota,
        staleTime: 1000 * 60 * 30, // 30min
        select: data => data?.subscription,
    }),
};

