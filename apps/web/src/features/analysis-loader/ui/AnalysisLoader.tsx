import { ScanningStatues } from "@/entities/scan";
import { Fact } from "@/features/analysis-loader/ui/Fact";
import { ProgressBar } from "@/features/analysis-loader/ui/ProgressBar";
import { BgBlur } from "@/shared/ui/BgBlur";
import React, { FC, memo } from 'react';
import { FaHourglass } from "react-icons/fa6";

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

            {/*<div*/}
            {/*    className="flex flex-col items-center p-6 bg-white/70 text-zinc-800 rounded-3xl shadow-xl w-xs z-10"*/}
            {/*>*/}
            {/*    <FaHourglass className="size-18 mb-3"/>*/}

            {/*    <h2 className="text-lg font-semibold text-gray-800 mb-2 text-center">*/}
            {/*        Анализ состава...*/}
            {/*    </h2>*/}

            {/*    <p className="text-gray-600 text-sm mb-4 text-center">*/}
            {/*        Текущий статус: {scanningStatus}*/}
            {/*    </p>*/}
            {/*</div>*/}
        </BgBlur>
    );
});