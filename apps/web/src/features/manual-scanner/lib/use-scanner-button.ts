import { ScanningStatues } from "@/entities/scan";
import { useManualScannerDeps } from "@/features/manual-scanner/deps";
import { useEffect } from "react";

export const useScannerButton = () => {
    const {
              text,
              registerHandler,
              setScannerButtonType,

              scanningStatus,
              createScan,
          } = useManualScannerDeps();

    const handleScannerButtonClick = async () => {
        // Create new manual scan
        if (text && scanningStatus === ScanningStatues.INITIAL) {
            createScan();
            setScannerButtonType('loading');
        }

        // Todo paint textarea red when text is empty
    }

    useEffect(() => {
        registerHandler(handleScannerButtonClick);
        return () => registerHandler(() => null);
    }, [handleScannerButtonClick, registerHandler]);

    useEffect(() => {
        setScannerButtonType('enter-text');
    }, []);
}