import { Scan, ScanStatusChanged } from "@/shared/api/scan";
import { makeAutoObservable, reaction } from "mobx";

// Just alias
export const ProcessingStatuses = ScanStatusChanged.Statuses;
export type ProcessingStatuses = typeof ProcessingStatuses[keyof typeof ProcessingStatuses];

class ScannerStore {

    scanId: string = "";

    photoUploadProgress: number = 0;
    processingStatus: ProcessingStatuses = ProcessingStatuses.INITIAL;

    scanResult: Scan | null = null;

    constructor() {
        makeAutoObservable(this);

        // Observe scanId changes
        reaction(
            () => this.scanId,
            (newScanId: string) => {
                if (newScanId) {
                    console.log(123);
                } else {
                    console.log("Scan ID is empty");
                }
            }
        );
    }
}

export const scannerStore = new ScannerStore();
