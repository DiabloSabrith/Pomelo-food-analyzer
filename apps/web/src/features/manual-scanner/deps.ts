import { createStrictContext, useStrictContext } from "@/shared/lib/react";

export type ManualScannerDeps = {

};

export const ManualScannerDepsContext = createStrictContext<ManualScannerDeps>();

export const useManualScannerDeps = () => {
    return useStrictContext(ManualScannerDepsContext);
};