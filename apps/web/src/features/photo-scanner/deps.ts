import { createStrictContext, useStrictContext } from "@/shared/lib/react";

export type PhotoScannerDeps = {

};

export const PhotoScannerDepsContext = createStrictContext<PhotoScannerDeps>();

export const usePhotoScannerDeps = () => {
    return useStrictContext(PhotoScannerDepsContext);
};