import { createStrictContext, useStrictContext } from "@/shared/lib/react";

export type PhotoScannerDeps = {
    // registerScannerButtonClickHandler: (fn: () => void) => void;
    // createScan: () => Promise<boolean>;

    photo: File | null,
    setPhoto: (photo: File | null) => void,
    retakePhoto: () => void
};

export const PhotoScannerDepsContext = createStrictContext<PhotoScannerDeps>();

export const usePhotoScannerDeps = () => {
    return useStrictContext(PhotoScannerDepsContext);
};