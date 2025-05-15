import {createStrictContext, useStrictContext} from "@/shared/lib/react";

export type PhotoScannerDeps = {
    registerScannerButtonClickHandler: (fn: () => void) => void;

    photo: string | null,
    setPhoto: (photoBase64: string | null) => void,
    // photoUploadProgress: number;

};

export const PhotoScannerDepsContext = createStrictContext<PhotoScannerDeps>();

export const usePhotoScannerDeps = () => {
    return useStrictContext(PhotoScannerDepsContext);
};