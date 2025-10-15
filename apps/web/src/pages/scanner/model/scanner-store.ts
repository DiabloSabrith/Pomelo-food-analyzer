// This store can be used only in client component
'use client'

import { refetchQuota } from "@/entities/quota";
import { Scan, scanApi, ScanningStatues, ScanStatusChanged, ScanType } from "@/entities/scan";
import { errorMessageByStatus } from "@/pages/scanner/model/messges";
import { scanResult } from "@/pages/scanner/model/scan-result-mock";
import { ScanError } from "@/pages/scanner/model/types";
import { getErrorFromResponse } from "@/shared/api/errors";
import { SSEService } from "@/shared/api/sse-service";
import { ROUTES } from "@/shared/consts";
import { isCancel } from "axios";
import { action, makeAutoObservable, runInAction } from "mobx";

class ScannerStore {
    photo: File | null = null;
    composition: string = '';

    scanningStatus: ScanningStatues = ScanningStatues.INITIAL;
    scanResult: Scan | null = null;
    isScanResultOpen: boolean = false;
    scanId: string = '';
    error: ScanError | null = null;

    // public photoUploadProgress: number = 0;

    // Mock data
    // scanResult: Scan | null = scanResult;
    // isScanResultOpen: boolean = true;

    constructor(
        private sseService: SSEService
    ) {
        makeAutoObservable(this);
    }

    async reset() {
        runInAction(() => {
            this.photo = null;
            this.composition = '';
            this.scanningStatus = ScanningStatues.INITIAL;
            this.scanResult = null;
            this.scanId = '';
            this.error = null;
            this.sseService.unsubscribe();
        });

        await refetchQuota();
    }

    setPhoto(photo: File | null) {
        runInAction(() => {
            this.reset();
            this.photo = photo;
        });
    }

    setComposition(composition: string) {
        this.composition = composition;
    }

    /**
     * Create new scan (from photo)
     */
    async createPhotoScan() {
        try {
            if (!this.photo) throw new Error('Не выбрано фото для сканирования');

            runInAction(() => {
                this.scanResult = null;
                this.scanningStatus = ScanningStatues.UPLOADING;
                this.error = null;
            });

            const { data } = await scanApi.createScan({
                photo: this.photo,
                type : ScanType.FOOD
            });

            runInAction(() => {
                this.scanId = data.scan.id;
                this.scanningStatus = ScanningStatues.CREATED;
            });

            this.subscribeToScanStatusUpdates();
        } catch (err) {
            runInAction(() => {
                const error = getErrorFromResponse(err);
                this.error = error;

                // Add button to buy subscription if 403 error
                if (error.statusCode === 403) {
                    this.error.buttonText = 'Купить подписку';
                    this.error.href = ROUTES.SUBSCRIPTION;
                }

                this.scanningStatus = ScanningStatues.INITIAL;
            });
        }
    }

    /**
     * Create new scan (from text).
     */
    async createManualScan() {
        try {
            if (!this.composition) throw new Error('Не введен текст для анализа');

            runInAction(() => {
                this.scanResult = null;
                this.scanningStatus = ScanningStatues.UPLOADING;
                this.error = null;
            });

            const { data } = await scanApi.createScan({
                type       : ScanType.FOOD,
                composition: this.composition,
            });

            runInAction(() => {
                this.scanId = data.scan.id;
                this.scanningStatus = ScanningStatues.CREATED;
            });

            this.subscribeToScanStatusUpdates();
        } catch (err: any) {
            runInAction(() => {
                const error = getErrorFromResponse(err);
                this.error = error;

                // Add button to buy subscription if 403 error
                if (error.statusCode === 403) {
                    this.error.buttonText = 'Купить подписку';
                    this.error.href = ROUTES.SUBSCRIPTION;
                }

                this.scanningStatus = ScanningStatues.INITIAL;
            });
        }
    }

    private subscribeToScanStatusUpdates() {
        if (!this.scanId) return;

        this.sseService.subscribe<ScanStatusChanged.Payload>(
            `/scans/${this.scanId}/status-updates`,
            action(async (event) => {
                this.scanningStatus = event.status;

                // Fetch base result if scan is completed
                if (this.scanningStatus === ScanningStatues.COMPLETED) {
                    await this.getScanResult();
                }

                // For composition analysis we need to refetch scan when AI analysis will be completed
                if (this.scanningStatus === ScanningStatues.AI_ANALYSIS_COMPLETED) {
                    await this.getScanResult();
                }

                // We've got some error
                if (
                    this.scanningStatus == ScanningStatues.FAILED ||
                    this.scanningStatus == ScanningStatues.ANALYSIS_FAILED ||
                    this.scanningStatus == ScanningStatues.RECOGNITION_FAILED
                ) {
                    this.error = errorMessageByStatus[this.scanningStatus];
                    this.sseService.unsubscribe();
                }

                // Close SSE connection if scan is fully completed
                // and we don't need any updates more
                if (this.isScanCompleted()) {
                    console.log('unsubscribe from scan updates');
                    this.sseService.unsubscribe();
                }
            }),
            action((error) => {
                this.sseService.unsubscribe();
                // this.error = error;
            })
        );
    }

    // AbortController to cancel getScanResult in case of race condition
    private getScanResultAbortController: AbortController | null = null;

    private getScanResult = async () => {
        // Cancel previous request if it's still running
        if (this.getScanResultAbortController) this.getScanResultAbortController.abort();
        this.getScanResultAbortController = new AbortController();
        const signal = this.getScanResultAbortController.signal;

        try {
            const result = await scanApi.getScanById(this.scanId, { signal });
            runInAction(() => {
                this.scanResult = result.scan;
                this.isScanResultOpen = true;
            });
        } catch (error) {
            if (isCancel(error)) return;
            throw error;
        }
    }

    private isScanCompleted = () => {
        return (
            typeof this.scanResult?.aiAnalysis == 'string' && // Ai analysis is ready
            this.scanResult.analysis // Main analysis is ready
        );
    }

    public closeScanResult = async () => {
        runInAction(() => {
            this.isScanResultOpen = false;
            this.photo = null;
            this.composition = '';
            this.scanningStatus = ScanningStatues.INITIAL;
            this.scanId = '';
            this.sseService.unsubscribe();
        });

        // User used quota, update it
        await refetchQuota();
    }

    public dispose() {
        this.reset();
    }
}

export const scannerStore = new ScannerStore(
    new SSEService()
);
