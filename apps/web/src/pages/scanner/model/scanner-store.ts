import { Scan, ScanningStatues } from "@/shared/api/scan";
import { makeAutoObservable, reaction } from "mobx";

class ScannerStore {

    scanId: string = "";

    photo: string | null = null;
    photoUploadProgress: number = 0;
    scanningStatus: ScanningStatues = ScanningStatues.INITIAL;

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

    setPhoto(photo: string | null) {
        this.photo = photo;
    }
}

export const scannerStore = new ScannerStore();
