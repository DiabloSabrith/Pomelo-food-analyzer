import { ScanningStatues } from "@/entities/scan";
import { useManualScannerDeps } from "@/features/manual-scanner/deps";
import { CameraRefType, CapturePhoto } from "@/features/photo-scanner/ui/CapturePhoto";
import { PhotoPreview } from "@/features/photo-scanner/ui/PhotoPreview";
import { useScannerButtonContext } from "@/features/scan-button/context/ScannerButtonContext";
import { scannerStore } from "@/pages/scanner/model/scanner-store";
import { Input, Textarea } from "@heroui/input";
import { observer } from "mobx-react-lite";
import React, { FC, useEffect, useRef } from 'react';

export const ManualScanner: FC = observer(() => {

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
        if (!text) setScannerButtonType('analyze-text');
        else setScannerButtonType('scan');

        return () => scannerStore.dispose();
    }, [text]);

    return (
        <div
            className="absolute inset-0 bg-zinc-900 flex-center"
        >
            <Textarea
                className="max-w-xs"
                label="Состав"
                placeholder="E-1337, хрен, соль..."
                value={text}
                onChange={(e) => {
                    scannerStore.setText(e.target.value);
                }}
            />
        </div>
    );
});