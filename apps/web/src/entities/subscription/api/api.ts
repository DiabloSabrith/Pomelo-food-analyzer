import { api } from "@/shared/api/api-instanse";
import { BillingCreateSubscription, BillingGetMySubscription } from "@app/contracts";

export const subscriptionApi = {
    /**
     * Get active subscription or null.
     */
    getQuota: async () => {
        try {
            const result = await api.get<BillingGetMySubscription.Response>(
                BillingGetMySubscription.path
            );
            return result.data;
        } catch (error) {
            return null;
        }
    },
    buySubscription: async () => {
        const result = await api.post<BillingCreateSubscription.Response>(
            BillingCreateSubscription.path,
        );
        return result.data;
    }
}
