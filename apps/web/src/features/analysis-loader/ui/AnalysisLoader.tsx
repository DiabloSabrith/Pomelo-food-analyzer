import { ScanningStatues } from "@/entities/scan";
import { Fact } from "@/features/analysis-loader/ui/Fact";
import { ProgressBar } from "@/features/analysis-loader/ui/ProgressBar";
import { BgBlur } from "@/shared/ui/BgBlur";
import React, { FC, memo } from 'react';

export type AnalysisLoaderProps = {
    scanningStatus: ScanningStatues;
};

export const AnalysisLoader: FC<AnalysisLoaderProps> = memo(({
    scanningStatus
}) => {
    if (
        scanningStatus === ScanningStatues.INITIAL ||
        scanningStatus === ScanningStatues.FAILED ||
        scanningStatus === ScanningStatues.ANALYSIS_FAILED ||
        scanningStatus === ScanningStatues.RECOGNITION_FAILED ||

        scanningStatus === ScanningStatues.COMPLETED ||

        // Ai analysis is lazy loaded, so we don't show loader for it
        scanningStatus === ScanningStatues.AI_ANALYSIS_PENDING ||
        scanningStatus === ScanningStatues.AI_ANALYZING ||
        scanningStatus === ScanningStatues.AI_ANALYZED ||
        scanningStatus === ScanningStatues.AI_ANALYSIS_FAILED
    ) return null;

    return (
        <BgBlur>

            <Fact />

            <ProgressBar scanningStatus={scanningStatus} />

        </BgBlur>
    );
});