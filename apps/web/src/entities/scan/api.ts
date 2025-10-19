import { api } from "@/shared/api/api-instanse";
import { ScanCreate, ScanDelete, ScanGetMyScans, ScanGetScan, ScanStatusChanged, ScanUpdate } from "@app/contracts";
import type { Scan } from "@app/interfaces";
import { ScanStatus, ScanType } from "@app/interfaces";
import { AxiosRequestConfig } from "axios";

export { Scan, ScanStatus, ScanType, ScanStatusChanged };

// Just aliases
export const ScanningStatues = ScanStatusChanged.Statuses;
export type ScanningStatues = typeof ScanningStatues[keyof typeof ScanningStatues];

export const scanApi = {
    /**
     * Fetch scans for auth user or guest with infinity scroll or pagination
     * @param params - tanstack infinity query params
     */
    getMyScansPaginated: async (params: ScanGetMyScans.Request) => {
        try {
            const result = await api.get<ScanGetMyScans.Response>(
                ScanGetMyScans.path,
                { params },
            );
            return result.data;
        } catch (error) {
            return {
                scans     : [],
                nextCursor: null,
                hasMore   : false
            };
        }
    },

    /**
     * Create new scan from photo or composition.
     */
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
    },

    /**
     * Get scan by id.
     */
    getScanById: async (scanId: string,  options?: AxiosRequestConfig) => {
        const result = await api.get<ScanGetScan.Response>(
            ScanGetScan.getPath(scanId),
            options
        );
        return result.data;
    },

    /**
     * Update scan by id.
     */
    updateScan: async (scanId: string, dto: ScanUpdate.Request) => {
        return api.patch<ScanUpdate.Response>(
            ScanUpdate.getPath(scanId),
            dto
        );
    },

    /**
     * Delete scan by id.
     */
    deleteScan: async (scanId: string) => {
        return api.delete<ScanDelete.Response>(
            ScanDelete.getPath(scanId),
        );
    },
}