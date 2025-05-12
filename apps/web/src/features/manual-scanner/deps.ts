import { createStrictContext, useStrictContext } from "@/shared/lib/react";

export type ManualScannerDeps = {

};

export const ManulScannerDepsContext = createStrictContext<ManualScannerDeps>();

export const usePhotoScannerDeps = () => {
    return useStrictContext(ManulScannerDepsContext);
};