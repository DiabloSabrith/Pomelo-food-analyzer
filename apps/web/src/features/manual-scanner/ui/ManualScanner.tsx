import { ScanningStatues } from "@/entities/scan";
import { useManualScannerDeps } from "@/features/manual-scanner/deps";
import { CameraRefType, CapturePhoto } from "@/features/photo-scanner/ui/CapturePhoto";
import { PhotoPreview } from "@/features/photo-scanner/ui/PhotoPreview";
import { useScannerButtonContext } from "@/features/scan-button/context/ScannerButtonContext";
import { scannerStore } from "@/pages/scanner/model/scanner-store";
import React, { FC, useEffect, useRef } from 'react';

export const ManualScanner: FC = () => {

    const {
              registerClickHandler: registerScannerButtonClickHandler,
              setButtonType       : setScannerButtonType
          } = useScannerButtonContext();
    const { text } = scannerStore;

    const handleScannerButtonClick = async () => {
        // Create new manual scan
        if (text && scannerStore.scanningStatus === ScanningStatues.INITIAL) {
            scannerStore.createManualScan();
            setScannerButtonType('loading');
        }
    }

    useEffect(() => {
        registerScannerButtonClickHandler(handleScannerButtonClick);
        return () => registerScannerButtonClickHandler(() => null);
    }, [handleScannerButtonClick, registerScannerButtonClickHandler]);

    useEffect(() => {
        setScannerButtonType('analyze-text');
        return () => scannerStore.dispose();
    }, []);

    return (
        <div
            className="absolute inset-0 bg-zinc-900"
        >
            manual
        </div>
    );
}