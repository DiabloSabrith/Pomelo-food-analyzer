import { Scan } from "@/entities/scan";
import { createStrictContext, useStrictContext } from "@/shared/lib/react";

export type ScanResultDeps = {

    scanResult: Scan | null;

};

export const ScanResultDepsContext = createStrictContext<ScanResultDeps>();

export const useScanResultDeps = () => {
    return useStrictContext(ScanResultDepsContext);
};