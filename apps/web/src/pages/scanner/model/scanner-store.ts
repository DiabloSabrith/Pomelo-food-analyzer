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

    async createScan() {
        if (!this.photo) return;

        const convertPhoto = await fetch(this.photo);
        const blob = await convertPhoto.blob();
        const photo = new File([blob], "scan");


        const formData = new FormData();
        formData.append('photo', photo);
        formData.append('userId', 'admin');
        formData.append('type', 'food');

        try {
            const response = await fetch('http://localhost:3000/scans', {
                method: 'POST',
                body  : formData,
            });
            const result = await response.json();

            console.log("scanId: ",result.scan.id);
        } catch (error) {
            console.log(`Ошибка: ${(error as Error).message}`);
        }
    }
}

export const scannerStore = new ScannerStore();
