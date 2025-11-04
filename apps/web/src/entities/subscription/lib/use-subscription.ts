"use client";
import { subscriptionQueries } from "@/entities/subscription/api/queries";
import { useQuery } from "@tanstack/react-query";

export const useSubscription = () => {
    return useQuery(subscriptionQueries.getSubscription());
};
