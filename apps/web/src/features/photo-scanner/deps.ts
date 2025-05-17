import {createStrictContext, useStrictContext} from "@/shared/lib/react";

export type PhotoScannerDeps = {
    registerScannerButtonClickHandler: (fn: () => void) => void;

    photo: File | null,
    setPhoto: (photo: File | null) => void,
    createScan: () => Promise<boolean>;

};

export const PhotoScannerDepsContext = createStrictContext<PhotoScannerDeps>();

export const usePhotoScannerDeps = () => {
    return useStrictContext(PhotoScannerDepsContext);
};