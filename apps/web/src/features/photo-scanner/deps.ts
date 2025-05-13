import { createStrictContext, useStrictContext } from "@/shared/lib/react";

export type PhotoScannerDeps = {
    registerScannerButtonClickHandler: (fn: () => void) => void;

    photoUploadProgress: number;
};

export const PhotoScannerDepsContext = createStrictContext<PhotoScannerDeps>();

export const usePhotoScannerDeps = () => {
    return useStrictContext(PhotoScannerDepsContext);
};