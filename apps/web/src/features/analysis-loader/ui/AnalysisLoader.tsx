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
        scanningStatus === ScanningStatues.COMPLETED
    ) return null;

    return (
        <BgBlur>

            <Fact />

            <ProgressBar scanningStatus={scanningStatus} />

        </BgBlur>
    );
});