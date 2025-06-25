import { ScanningStatues } from "@/entities/scan";
import { createStrictContext, useStrictContext } from "@/shared/lib/react";

export type PhotoScannerDeps = {
    // registerScannerButtonClickHandler: (fn: () => void) => void;
    // createScan: () => Promise<boolean>;
    photo: File | null;
    setPhoto: (photo: File | null) => void;
    retakePhoto: () => void;

    /**
     * Change appearance of scanner button
     * @param type
     */
    setScannerButtonType: (type: 'capture-photo' | 'scan-photo' | 'loading') => void;

    /**
     * Handler will be run when scanner button is clicked
     * @param handler
     */
    registerHandler: (handler: () => void) => void;

    scanningStatus: ScanningStatues;
    createScan: () => void;
};

export const PhotoScannerDepsContext = createStrictContext<PhotoScannerDeps>();

export const usePhotoScannerDeps = () => {
    return useStrictContext(PhotoScannerDepsContext);
};