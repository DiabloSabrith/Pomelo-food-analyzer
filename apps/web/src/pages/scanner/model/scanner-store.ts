import {Scan, ScanningStatues, ScanStatusChanged} from "@/shared/api/scan";
import { makeAutoObservable, reaction } from "mobx";
import {dataUriToFile} from "@/shared/lib/dataUriToFile";
import {apiUrl} from "@/shared/api/api-instanse";

class ScannerStore {

    public scanId: string = "";
    public errors: string[] = [];

    public photo: File | null = null;

    // public photoUploadProgress: number = 0;

    private eventSource: EventSource | null = null;

    public scanningStatus: ScanningStatues = ScanningStatues.INITIAL;

    public scanResult: Scan | null = null;

    constructor() {
        makeAutoObservable(this);

        // Observe scanId changes
        // reaction(
        //     () => this.scanId,
        //     (newScanId: string) => {
        //         this.subscribeScanStatusUpdates(newScanId);
        //     }
        // );
    }

    setPhoto(photo: File | null) {
        this.photo = photo;
    }

    async createScan(): Promise<boolean> {
        if (!this.photo) return false;
        this.errors = [];
        this.scanningStatus = ScanningStatues.UPLOADING;
        console.log('send photo')

        const formData = new FormData();
        formData.append('photo', this.photo);
        formData.append('userId', 'admin');
        formData.append('type', 'food');

        try {
            const response = await fetch(apiUrl + '/scans', {
                method: 'POST',
                body  : formData,
            });
            const result = await response.json();

            console.log("scanId: ",result.scan.id);

            this.scanId = result.scan.id;
            this.scanningStatus = ScanningStatues.CREATED;

            this.subscribeScanStatusUpdates();

            return true;
        } catch (error) {
            console.log(`Ошибка: ${(error as Error).message}`);
            this.scanId = '';
            this.scanningStatus = ScanningStatues.INITIAL;
            return false;
        }
    }

    private subscribeScanStatusUpdates() {
        if (!this.scanId || this.eventSource)
            this.unsubscribeScanStatusUpdates();

        this.eventSource = new EventSource(apiUrl + `/scans/${this.scanId}/status-updates`);

        this.eventSource.onopen = () => console.log('>>> SSE connection opened');

        this.eventSource.onerror = (e) => {
            console.log('>>> ERROR!', e);
        };

        this.eventSource.onmessage = (e: MessageEvent) => {
            const data: ScanStatusChanged.Payload = JSON.parse(e.data);
            this.scanningStatus = data.status;

            if(this.scanningStatus == ScanStatusChanged.Statuses.COMPLETED) {
                this.getScanResult();
            }

            console.log(">>>", data);
        };
    }

    // Private method to close EventSource
    public unsubscribeScanStatusUpdates() {
        if (this.eventSource) {
            this.eventSource.close();
            this.eventSource = null;
        }
    }

    private getScanResult = async () => {
        const response = await fetch(apiUrl + '/scans/' + this.scanId);
        const result: Scan = await response.json();
        this.scanResult = result;
        console.log(this.scanResult)
    }

    public dispose() {
        this.unsubscribeScanStatusUpdates();
    }
}

export const scannerStore = new ScannerStore();
