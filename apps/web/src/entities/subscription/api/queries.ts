import { subscriptionApi } from "@/entities/subscription";
import { queryOptions } from "@tanstack/react-query";

export const subscriptionQueries = {
    getSubscription: () => queryOptions({
        queryKey: ['subscription'],
        queryFn: subscriptionApi.getQuota,
        staleTime: 1000 * 60 * 60 * 30, // 30 days
        select: data => data?.subscription,
    }),
};

