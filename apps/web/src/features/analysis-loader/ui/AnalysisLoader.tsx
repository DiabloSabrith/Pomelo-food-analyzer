import { ScanningStatues } from "@/entities/scan";
import React, { FC, memo } from 'react';
import { FaFaceFrownOpen, FaHourglass } from "react-icons/fa6";

export type AnalysisLoaderProps = {
    scanningStatus: ScanningStatues;
    error: string;
};

export const AnalysisLoader: FC<AnalysisLoaderProps> = memo(({
    scanningStatus,
    error
}) => {
    if (error) return (
        <div className="absolute inset-0 backdrop-blur-lg flex items-center justify-center">
            <div
                className="flex flex-col items-center p-6 bg-white/70 text-zinc-800 rounded-3xl shadow-xl w-xs z-10"
            >
                <FaFaceFrownOpen className="size-18 mb-3"/>
                <h2 className="text-lg font-semibold text-gray-800 mb-2 text-center">
                    Не удалось проанализировать состав
                </h2>

                <p className="text-red-400 font-semibold text-sm mb-4 text-center">
                    {error}
                </p>
            </div>
        </div>
    );

    if (
        scanningStatus === ScanningStatues.INITIAL ||
        scanningStatus === ScanningStatues.COMPLETED
    ) return null;

    return (
        <div className="absolute inset-0 backdrop-blur-lg flex items-center justify-center">
            <div
                className="flex flex-col items-center p-6 bg-white/70 text-zinc-800 rounded-3xl shadow-xl w-xs z-10"
            >
                <FaHourglass className="size-18 mb-3"/>
                <h2 className="text-lg font-semibold text-gray-800 mb-2 text-center">
                    Анализ состава...
                </h2>

                <p className="text-gray-600 text-sm mb-4 text-center">
                    Текущий статус: {scanningStatus}
                </p>
            </div>
        </div>
    );
});