import { api } from "@/shared/api/api-instanse";
import {
    ScanGetQuota

} from "@app/contracts";

export const quotaApi = {
    /**
     * Get quota for current user or guest.
     */
    getQuota: async () => {
        try {
            const result = await api.get<ScanGetQuota.Response>(
                ScanGetQuota.path
            );
            return result.data;
        } catch (error) {
            return null;
        }
    },
}
