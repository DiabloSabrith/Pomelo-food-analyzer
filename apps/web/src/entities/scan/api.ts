import { api } from "@/shared/api/api-instanse";
import { ScanCreate, ScanGetScan } from "@app/contracts";
import { ScanStatusChanged } from "@app/contracts/scan/scan.status-changed";
import type { Scan } from "@app/interfaces";
import { ScanStatus, ScanType } from "@app/interfaces/scan.interface";

export { Scan as Scan, ScanStatus, ScanType, ScanStatusChanged };

// Just alias
export const ScanningStatues = ScanStatusChanged.Statuses;
export type ScanningStatues = typeof ScanningStatues[keyof typeof ScanningStatues];

export const scanApi = {

    getScanById: async (scanId: string) => {
        const result = await api.get<ScanGetScan.Response>('/scans/' + scanId);
        return result;
    },

    createScan: async ({photo, type, userId}: ScanCreate.Request) => {
        const formData = new FormData();
        formData.append('photo', photo);
        formData.append('userId', userId);
        formData.append('type', 'photo');

        return api.post<ScanCreate.Response>("/scan", formData);
    }
}