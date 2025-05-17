import { Scan, ScanningStatues } from "@/shared/api/scan";
import { makeAutoObservable, reaction } from "mobx";
import {dataUriToFile} from "@/shared/lib/dataUriToFile";

class ScannerStore {

    scanId: string = "";
    errors: string[] = [];

    photo: File | null = null;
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

    setPhoto(photo: File | null) {
        this.photo = photo;
    }

    async createScan(): Promise<boolean> {
        if (!this.photo) return false;
        this.errors = [];
        console.log('send photo')

        const formData = new FormData();
        formData.append('photo', this.photo);
        formData.append('userId', 'admin');
        formData.append('type', 'food');

        try {
            const response = await fetch('http://localhost:3000/scans', {
                method: 'POST',
                body  : formData,
            });
            const result = await response.json();

            console.log("scanId: ",result.scan.id);
            this.scanId = result.scan.id;
            return true;
        } catch (error) {
            console.log(`Ошибка: ${(error as Error).message}`);
            this.scanId = '';
            return false;
        }
    }
}

export const scannerStore = new ScannerStore();
