import { ScanningStatues } from "@/entities/scan";
import { Progress } from "@heroui/react";
import React, {memo, FC} from 'react';

const progressByStatus = {
    [ScanningStatues.INITIAL]: 0,
    [ScanningStatues.UPLOADING]: 10,
    [ScanningStatues.CREATED]: 20,
    [ScanningStatues.RECOGNITION_PENDING]: 25,
    [ScanningStatues.RECOGNIZING]: 30,
    [ScanningStatues.RECOGNITION_FAILED]: 100,
    [ScanningStatues.RECOGNIZED]: 60,
    [ScanningStatues.ANALYSIS_PENDING]: 70,
    [ScanningStatues.ANALYZING]: 80,
    [ScanningStatues.ANALYSIS_FAILED]: 100,
    [ScanningStatues.ANALYZED]: 90,
    [ScanningStatues.COMPLETED]: 100,
    [ScanningStatues.FAILED]: 100,
};

const labelByStatus = {
    [ScanningStatues.INITIAL]: "Ожидание",
    [ScanningStatues.UPLOADING]: "Загрузка фото",
    [ScanningStatues.CREATED]: "В очереди",
    [ScanningStatues.RECOGNITION_PENDING]: "Ожидание распознавания состава",
    [ScanningStatues.RECOGNIZING]: "Извлечение состава",
    [ScanningStatues.RECOGNITION_FAILED]: "Ошибка извлечения состава",
    [ScanningStatues.RECOGNIZED]: "Состав извлечён",
    [ScanningStatues.ANALYSIS_PENDING]: "Ожидание анализа",
    [ScanningStatues.ANALYZING]: "Анализ состава",
    [ScanningStatues.ANALYSIS_FAILED]: "Ошибка анализа состава",
    [ScanningStatues.ANALYZED]: "Проанализировано",
    [ScanningStatues.COMPLETED]: "Завершено",
    [ScanningStatues.FAILED]: "Не удалось проанализировать",
};

type ProgressBarProps = {
    scanningStatus: ScanningStatues;
}

export const ProgressBar: FC<ProgressBarProps> = memo(({
    scanningStatus
}) => {


    return (
        <Progress
            className="fixed bottom-52 left-6 right-6 w-auto"
            classNames={{
                label: "text-sm font-light text-white mx-auto",
                track: "bg-[#e4e4e4]/30 backdrop-blur-sm rounded-x h-6 shadow-medium",
                indicator: "bg-accent-lightgreen rounded-x"
            }}
            radius="sm"
            label={labelByStatus[scanningStatus] || "Загрузка..."}
            value={progressByStatus[scanningStatus] || 0}
        />
    );
});