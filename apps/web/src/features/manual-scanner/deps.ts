import { createStrictContext, useStrictContext } from "@/shared/lib/react";

export type ManualScannerDeps = {
    text: string,
    setText: (text: string) => void,
};

export const ManualScannerDepsContext = createStrictContext<ManualScannerDeps>();

export const useManualScannerDeps = () => {
    return useStrictContext(ManualScannerDepsContext);
};