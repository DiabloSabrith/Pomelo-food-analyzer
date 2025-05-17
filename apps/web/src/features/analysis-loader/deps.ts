import { createStrictContext, useStrictContext } from "@/shared/lib/react";
import {ScanningStatues} from "@/shared/api/scan";

export type AnalysisLoaderDeps = {
    scanningStatus: ScanningStatues;
};

export const AnalysisLoaderDepsContext = createStrictContext<AnalysisLoaderDeps>();

export const useAnalysisLoaderDeps = () => {
    return useStrictContext(AnalysisLoaderDepsContext);
};