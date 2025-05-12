import { createStrictContext, useStrictContext } from "@/shared/lib/react";

export type AnalysisLoaderDeps = {

};

export const AnalysisLoaderDepsContext = createStrictContext<AnalysisLoaderDeps>();

export const useAnalysisLoaderDeps = () => {
    return useStrictContext(AnalysisLoaderDepsContext);
};