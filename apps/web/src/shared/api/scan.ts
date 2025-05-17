import { ScanStatusChanged } from "@app/contracts/scan/scan.status-changed";
import type { Scan } from "@app/interfaces";
import { ScanStatus, ScanType } from "@app/interfaces/scan.interface";

export { ScanStatus, ScanType, Scan, ScanStatusChanged };

// Just alias
export const ScanningStatues = ScanStatusChanged.Statuses;
export type ScanningStatues = typeof ScanningStatues[keyof typeof ScanningStatues];

export const scanApi = {

}