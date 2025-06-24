import { ScanningStatues } from "@/entities/scan";
import { CameraRefType, CapturePhoto } from "@/features/photo-scanner/ui/CapturePhoto";
import { PhotoPreview } from "@/features/photo-scanner/ui/PhotoPreview";
import { useScannerButtonContext } from "@/features/scan-button/context/ScannerButtonContext";
import { scannerStore } from "@/pages/scanner/model/scanner-store";
import React, { FC, useEffect, useRef } from 'react';

export const PhotoScanner: FC = () => {

    const {
              registerClickHandler: registerScannerButtonClickHandler,
              setButtonType       : setScannerButtonType
          } = useScannerButtonContext();

    const { photo } = scannerStore;

    const cameraRef = useRef<CameraRefType>(null);

    const handleScannerButtonClick = async () => {
        // Take a photo using camera
        if (!photo && cameraRef.current) {
            cameraRef.current.capture();
        }

        // Create new scan
        if (photo && scannerStore.scanningStatus === ScanningStatues.INITIAL) {
            scannerStore.createPhotoScan();
            setScannerButtonType('loading');
        }
    }

    useEffect(() => {
        registerScannerButtonClickHandler(handleScannerButtonClick);
        return () => registerScannerButtonClickHandler(() => null);
    }, [handleScannerButtonClick, registerScannerButtonClickHandler]);

    useEffect(() => {
        setScannerButtonType('capture');
        return () => {
            scannerStore.dispose();
        }
    }, []);

    return (
        <>
            <CapturePhoto cameraRef={cameraRef}/>

            <PhotoPreview />
        </>
    );
}