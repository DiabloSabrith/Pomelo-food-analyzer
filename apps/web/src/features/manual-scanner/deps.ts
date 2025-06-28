import { ScanningStatues } from "@/entities/scan";
import { createStrictContext, useStrictContext } from "@/shared/lib/react";

export type ManualScannerDeps = {
    composition: string;
    setComposition: (text: string) => void;
    clearComposition: () => void;

    /**
     * Change appearance of scanner button
     * @param type
     */
    setScannerButtonType: (type: 'enter-text' | 'scan-text' | 'loading') => void;

    /**
     * Handler will be run when scanner button is clicked
     * @param handler
     */
    registerHandler: (handler: () => void) => void;

    scanningStatus: ScanningStatues;
    createScan: () => void;
};

export const ManualScannerDepsContext = createStrictContext<ManualScannerDeps>();

export const useManualScannerDeps = () => {
    return useStrictContext(ManualScannerDepsContext);
};