import { ScanningStatues } from "@/entities/scan";
import { Progress } from "@heroui/progress";
import React, { FC, memo, useEffect, useState } from 'react';

const progressByStatus: Record<string, number> = {
    // Creating and uploading
    [ScanningStatues.INITIAL]  : 0,
    [ScanningStatues.UPLOADING]: 10,
    [ScanningStatues.CREATED]  : 20,

    // Recognition
    [ScanningStatues.RECOGNITION_PENDING]: 25,
    [ScanningStatues.RECOGNIZING]        : 30,
    [ScanningStatues.RECOGNITION_FAILED] : 100,
    [ScanningStatues.RECOGNIZED]         : 50,

    // AI Analysis (parallel to regular analysis)
    // It will be loaded using refetch when AI_ANALYSIS_COMPLETED
    // [ScanningStatues.AI_ANALYSIS_PENDING]: 25,
    // [ScanningStatues.AI_ANALYZING]: 30,
    // [ScanningStatues.AI_ANALYZED]: 90,
    // [ScanningStatues.AI_ANALYZED_FAILED]: 90,
    // [ScanningStatues.AI_ANALYSIS_COMPLETED]: 90,

    // Analysis
    [ScanningStatues.ANALYSIS_PENDING]: 55,
    [ScanningStatues.ANALYZING]       : 70,
    [ScanningStatues.ANALYZED]        : 90,
    [ScanningStatues.ANALYSIS_FAILED] : 100,

    // End
    [ScanningStatues.COMPLETED]: 100,
    [ScanningStatues.FAILED]   : 100,
};

const labelByStatus: Record<string, string> = {
    // Creating and uploading
    [ScanningStatues.INITIAL]  : "Ожидание",
    [ScanningStatues.UPLOADING]: "Отправляем на анализ",
    [ScanningStatues.CREATED]  : "В очереди",

    // Recognition
    [ScanningStatues.RECOGNITION_PENDING]: "Ожидание распознавания состава",
    [ScanningStatues.RECOGNIZING]        : "Извлечение состава",
    [ScanningStatues.RECOGNITION_FAILED] : "Ошибка извлечения состава",
    [ScanningStatues.RECOGNIZED]         : "Состав извлечён",

    // AI Analysis (parallel to regular analysis)
    [ScanningStatues.AI_ANALYSIS_PENDING]: "Ожидание ИИ анализа",
    [ScanningStatues.AI_ANALYZING]       : "Нейросеть изучает состав",
    [ScanningStatues.AI_ANALYZED]        : "ИИ анализ готов",
    [ScanningStatues.AI_ANALYSIS_FAILED] : "ИИ нечего сказать о составе",

    // Analysis
    [ScanningStatues.ANALYSIS_PENDING]: "Ожидание анализа",
    [ScanningStatues.ANALYZING]       : "Анализ состава",
    [ScanningStatues.ANALYSIS_FAILED] : "Ошибка анализа состава",
    [ScanningStatues.ANALYZED]        : "Проанализировано",

    // End
    [ScanningStatues.COMPLETED]: "Завершено",
    [ScanningStatues.FAILED]   : "Не удалось проанализировать",
};

type ProgressBarProps = {
    scanningStatus: ScanningStatues;
}

export const ProgressBar: FC<ProgressBarProps> = memo(({
    scanningStatus
}) => {
    const [validStatus, setValidStatus] = useState<ScanningStatues>(scanningStatus);

    useEffect(() => {
        // Update validStatus only if it exists in the progressByStatus
        if (scanningStatus in progressByStatus) setValidStatus(scanningStatus);
    }, [scanningStatus]);

    return (
        <Progress
            className="fixed bottom-52 left-6 right-6 w-auto"
            classNames={{
                label    : "text-sm font-light text-white mx-auto",
                track    : "bg-[#e4e4e4]/30 backdrop-blur-sm h-6 shadow-medium",
                indicator: "bg-background-lightgreen"
            }}
            radius="sm"
            label={labelByStatus[validStatus] || "Загрузка..."}
            value={progressByStatus[validStatus] || 0}
        />
    );
});