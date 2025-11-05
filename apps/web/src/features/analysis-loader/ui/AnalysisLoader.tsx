import { ScanningStatues } from "@/entities/scan";
import { Fact } from "@/features/analysis-loader/ui/Fact";
import { ProgressBar } from "@/features/analysis-loader/ui/ProgressBar";
import { BgBlur } from "@/shared/ui/BgBlur";
import React, { FC, memo, useEffect, useState } from 'react';

export type AnalysisLoaderProps = {
    scanningStatus: ScanningStatues;
};

const acceptableStatuses: ScanningStatues[] = [
    // Creating and uploading
    ScanningStatues.INITIAL,
    ScanningStatues.UPLOADING,
    ScanningStatues.CREATED,

    // Recognition
    ScanningStatues.RECOGNITION_PENDING,
    ScanningStatues.RECOGNIZING,
    ScanningStatues.RECOGNITION_FAILED,
    ScanningStatues.RECOGNIZED,

    // Analysis
    ScanningStatues.ANALYSIS_PENDING,
    ScanningStatues.ANALYZING,
    ScanningStatues.ANALYZED,
    ScanningStatues.ANALYSIS_FAILED,

    // End
    ScanningStatues.COMPLETED,
    ScanningStatues.FAILED,
];

export const AnalysisLoader: FC<AnalysisLoaderProps> = memo(({
    scanningStatus
}) => {
    const [status, setStatus] = useState<ScanningStatues>(scanningStatus);

    // Update to only acceptable statuses
    useEffect(() => {
        if (acceptableStatuses.includes(scanningStatus))
            setStatus(scanningStatus);
    }, [scanningStatus]);

    if (
        status === ScanningStatues.INITIAL ||
        status === ScanningStatues.FAILED ||
        status === ScanningStatues.ANALYSIS_FAILED ||
        status === ScanningStatues.RECOGNITION_FAILED ||
        status === ScanningStatues.COMPLETED
    ) return null;

    return (
        <BgBlur>

            <div className="relative size-full flex-center container-mobile">
                <Fact />

                <ProgressBar scanningStatus={status} />
            </div>

        </BgBlur>
    );
});