import { ScanningStatues } from "@/entities/scan";
import { createStrictContext, useStrictContext } from "@/shared/lib/react";

export type AnalysisLoaderDeps = {
    scanningStatus: ScanningStatues;
};

export const AnalysisLoaderDepsContext = createStrictContext<AnalysisLoaderDeps>();

export const useAnalysisLoaderDeps = () => {
    return useStrictContext(AnalysisLoaderDepsContext);
};