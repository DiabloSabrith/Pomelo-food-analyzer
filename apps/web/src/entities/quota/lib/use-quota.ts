"use client";
import { quotaQueries } from "@/entities/quota/api";
import { useQuery } from "@tanstack/react-query";

export const useQuota = () => {
    return useQuery(quotaQueries.getQuota());
};
