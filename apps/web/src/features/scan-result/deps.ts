import {createStrictContext, useStrictContext} from "@/shared/lib/react";
import {Scan} from "@/shared/api/scan";

export type ScanResultDeps = {

    scanResult: Scan | null;

};

export const ScanResultDepsContext = createStrictContext<ScanResultDeps>();

export const useScanResultDeps = () => {
    return useStrictContext(ScanResultDepsContext);
};