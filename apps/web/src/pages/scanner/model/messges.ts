import { ScanningStatues } from "@/entities/scan";
import { ScanError } from "@/pages/scanner/model/types";

type FailedStatuses =
    | typeof ScanningStatues.FAILED
    | typeof ScanningStatues.RECOGNITION_FAILED
    | typeof ScanningStatues.ANALYSIS_FAILED;

export const errorMessageByStatus: Record<FailedStatuses, ScanError> = {
    [ScanningStatues.FAILED]: {
        title: 'Ошибка сканирования',
        message: 'Попробуйте еще раз или выберите другой способ ввода состава продукта',
    },
    [ScanningStatues.RECOGNITION_FAILED]: {
        title: 'Ошибка распознавания',
        message: 'Не удалось распознать текст на фото. Попробуйте сделать другое фото',
    },
    [ScanningStatues.ANALYSIS_FAILED]: {
        title: 'Ошибка анализа',
        message: 'Не удалось проанализировать состав. Повторите попытку позже',
    },
};