import { api } from "@/shared/api/api-instanse";
import { ScanCreate, ScanGetMyScans, ScanGetScan, ScanStatusChanged } from "@app/contracts";
import type { Scan } from "@app/interfaces";
import { ScanStatus, ScanType } from "@app/interfaces";

export { Scan as Scan, ScanStatus, ScanType, ScanStatusChanged };

// Just alias
export const ScanningStatues = ScanStatusChanged.Statuses;
export type ScanningStatues = typeof ScanningStatues[keyof typeof ScanningStatues];

export const scanApi = {
    getScanById: async (scanId: string) => {
        const result = await api.get<ScanGetScan.Response>(
            ScanGetScan.getPath(scanId)
        );
        return result.data;
    },

    /**
     * Fetch scans for auth user or guest with infinity scroll or pagination
     * @param params - tanstack infinity query params
     */
    getMyScansPaginated: async (params: ScanGetMyScans.Request) => {
        try{
            const result = await api.get<ScanGetMyScans.Response>(
                ScanGetMyScans.path,
                { params },
            );
            return result.data;
        } catch (error) {
            console.log(error);
            return {
                scans: [],
                nextCursor: null,
                hasMore: false
            };
        }
    },

    createScan: async ({
        type,
        photo,
        composition,
    }: ScanCreate.Request) => {
        const formData = new FormData();
        if (photo) formData.append('photo', photo);
        if (composition) formData.append('composition', composition);
        formData.append('type', type);

        return api.post<ScanCreate.Response>(
            ScanCreate.path,
            formData
        );
    }
}