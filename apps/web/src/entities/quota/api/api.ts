import { api } from "@/shared/api/api-instanse";
import { ScanGetQuota } from "@app/contracts";

export const quotaApi = {
    /**
     * Get quota for current user or guest.
     * Throws error if request fails (including 401).
     */
    getQuota: async () => {
        const result = await api.get<ScanGetQuota.Response>(
            ScanGetQuota.path
        );
        return result.data;
    },
}
