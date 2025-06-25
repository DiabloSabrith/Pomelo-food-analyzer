import { ScanningStatues } from "@/entities/scan";
import { CameraRefType } from "@/features/photo-scanner";
import { usePhotoScannerDeps } from "@/features/photo-scanner/deps";
import { useEffect, useRef } from "react";

export const useScannerButton = () => {
    const {
              photo,
              setScannerButtonType,
              registerHandler,

              scanningStatus,
              createScan,
          } = usePhotoScannerDeps();

    const cameraRef = useRef<CameraRefType>(null);

    const handleScannerButtonClick = async () => {
        // Take a photo using camera
        if (!photo && cameraRef.current) {
            cameraRef.current.capture();
        }

        // Create new scan
        if (photo && scanningStatus === ScanningStatues.INITIAL) {
            createScan();
            setScannerButtonType('loading');
        }
    }

    useEffect(() => {
        registerHandler(handleScannerButtonClick);
        return () => registerHandler(() => null);
    }, [handleScannerButtonClick, registerHandler]);

    useEffect(() => {
        setScannerButtonType('capture-photo');
    }, []);

    return {
        cameraRef
    };
}