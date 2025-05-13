import { createStrictContext, useStrictContext } from "@/shared/lib/react";

export type PhotoScannerDeps = {
    photoUploadProgress: number
};

export const PhotoScannerDepsContext = createStrictContext<PhotoScannerDeps>();

export const usePhotoScannerDeps = () => {
    return useStrictContext(PhotoScannerDepsContext);
};