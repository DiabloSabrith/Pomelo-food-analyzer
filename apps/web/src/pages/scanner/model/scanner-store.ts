import { Scan, ScanningStatues } from "@/shared/api/scan";
import { makeAutoObservable, reaction } from "mobx";
import {dataUriToFile} from "@/shared/lib/dataUriToFile";

class ScannerStore {

    scanId: string = "";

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

    async createScan(): Promise<string> {
        if (!this.photo) return '';

        // function base64FileToBlob(dataURI: string) {
        //     const splitDataURI = dataURI.split(',')
        //     const byteString = splitDataURI[0].indexOf('base64') >= 0 ? atob(splitDataURI[1]) : decodeURI(splitDataURI[1])
        //     const mimeString = splitDataURI[0].split(':')[1].split(';')[0]
        //
        //     const ia = new Uint8Array(byteString.length)
        //     for (let i = 0; i < byteString.length; i++)
        //         ia[i] = byteString.charCodeAt(i)
        //
        //     return new Blob([ia], { type: mimeString })
        // }



        console.log('send photo')

        // const convertPhoto = await fetch(this.photo);
        // const blob = await convertPhoto.blob();
        // const photo = new File([blob], "scan");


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
            return result.scan.id;
        } catch (error) {
            console.log(`Ошибка: ${(error as Error).message}`);
            return '';
        }
    }
}

export const scannerStore = new ScannerStore();
