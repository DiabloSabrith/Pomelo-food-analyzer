import { api } from "@/shared/api/api-instanse";
import { ScanCreate, ScanGetScan, ScanGetScansByUserId, ScanStatusChanged } from "@app/contracts";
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

    getScanByUserId: async (userId: string) => {
        try{
            const result = await api.get<ScanGetScansByUserId.Response>(
                ScanGetScansByUserId.getPath(userId)
            );
            return result.data;
        } catch (error) {
            console.log(error);
            return {scans: []};
        }
    },

    createScan: async ({
        type,
        userId,
        photo,
        composition,
    }: ScanCreate.Request) => {
        const formData = new FormData();
        if (photo) formData.append('photo', photo);
        if (composition) formData.append('composition', composition);
        formData.append('userId', userId);
        formData.append('type', type);

        return api.post<ScanCreate.Response>(
            ScanCreate.path,
            formData
        );
    }
}