// This store can be used only in client component
'use client'

import { refetchQuota } from "@/entities/quota";
import { Scan, scanApi, ScanningStatues, ScanStatus, ScanStatusChanged, ScanType } from "@/entities/scan";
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

    // AbortController to cancel getScanResult in case of race condition
    private getScanResultAbortController: AbortController | null = null;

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
        if (!this.photo) throw new Error('Не выбрано фото для сканирования');

        await this.createScan({
            photo: this.photo,
            type: ScanType.FOOD
        });
    }

    /**
     * Create new scan (from text).
     */
    async createManualScan() {
        if (!this.composition) throw new Error('Не введен текст для анализа');

        await this.createScan({
            type: ScanType.FOOD,
            composition: this.composition,
        });
    }

    private resetDataBeforeScan() {
        runInAction(() => {
            this.scanResult = null;
            this.scanningStatus = ScanningStatues.UPLOADING;
            this.error = null;
            this.sseService.unsubscribe();
            this.getScanResultAbortController?.abort();
            this.getScanResultAbortController = null;
        });
    }

    /**
     * Unified scan creation logic.
     */
    private async createScan(params: Parameters<typeof scanApi.createScan>[0]) {
        try {
            this.resetDataBeforeScan();

            const { data } = await scanApi.createScan(params);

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

    private subscribeToScanStatusUpdates() {
        if (!this.scanId) return;

        this.sseService.subscribe<ScanStatusChanged.Payload>(
            `/scans/${this.scanId}/status-updates`,
            // On message
            action(async (event) => {
                // Abort (the first) getScanResult if it's still processing
                // 'cause we know that there is new update coming and previous result is outdated
                this.getScanResultAbortController?.abort();

                this.scanningStatus = event.status;

                // Fetch base result if scan is completed
                if (this.scanningStatus === ScanningStatues.COMPLETED) {
                    await this.getScanResult();
                }

                // For text-composition analysis we need to
                // refetch scan when AI analysis will be completed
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
            }),
            // On error
            action((error) => {
                this.sseService.unsubscribe();
                // this.error = error;
            }),
            // On open
            action(async () => {
                await this.getScanResult();
            })
        );
    }

    /**
     * Fetch active scan result and open it if it's completed.
     */
    private getScanResult = async () => {
        // Cancel previous request if it's still running, 'cause it's outdated now
        if (this.getScanResultAbortController) this.getScanResultAbortController.abort();
        this.getScanResultAbortController = new AbortController();
        const signal = this.getScanResultAbortController.signal;

        try {
            // Fetch scan result
            const scan = (await scanApi.getScanById(this.scanId, { signal })).scan;

            runInAction(() => {
                this.scanResult = scan;

                // Open scan result UI
                // If scan is completed (even if no AI analysis yet) or failed
                if (
                    scan.status === ScanStatus.COMPLETED ||
                    scan.status === ScanStatus.RECOGNITION_FAILED ||
                    scan.status === ScanStatus.ANALYSIS_FAILED
                ) this.isScanResultOpen = true;

                // Wait for lazy loading AI analysis
                if (this.isScanFullyCompleted()) {
                    // Close SSE connection if scan is fully completed (Including AI analysis)
                    // and we don't need any updates more
                    this.sseService.unsubscribe();
                }
            });
        } catch (error) {
            if (isCancel(error)) return; // Skip if request was cancelled by abort controller
            throw error;
        }
    }

    private isScanFullyCompleted = () => {
        if (!this.scanResult) return false;

        // Is scan fully completed (including AI analysis)
        const isCompleted = (
            typeof this.scanResult.aiAnalysis == 'string' && // Ai analysis is ready (null if pending)
            this.scanResult.analysis // Main analysis is ready
        );

        const isFailed = (
            this.scanResult.status === ScanStatus.RECOGNITION_FAILED ||
            this.scanResult.status === ScanStatus.ANALYSIS_FAILED
        )

        return isCompleted || isFailed;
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
