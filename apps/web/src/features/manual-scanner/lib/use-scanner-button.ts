import { ScanningStatues } from "@/entities/scan";
import { useManualScannerDeps } from "@/features/manual-scanner/deps";
import { useEffect } from "react";

export const useScannerButton = () => {
    const {
              composition,
              registerHandler,
              setScannerButtonType,

              scanningStatus,
              createScan,
          } = useManualScannerDeps();

    const handleScannerButtonClick = async () => {
        // Create new manual scan
        if (composition && scanningStatus === ScanningStatues.INITIAL) {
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