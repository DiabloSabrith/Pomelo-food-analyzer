import { quotaQueries } from "@/entities/quota";
import { subscriptionApi } from "@/entities/subscription";
import { subscriptionQueries } from "@/entities/subscription/api/queries";
import { queryClient } from "@/shared/api/query-client";
import { useMutation } from "@tanstack/react-query";

export const useBuySubscription = () => {
    return useMutation({
        mutationFn: subscriptionApi.buySubscription,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: subscriptionQueries.getSubscription().queryKey,
            });

            queryClient.invalidateQueries({
                queryKey: quotaQueries.getQuota().queryKey,
            });
        },
    });
};
