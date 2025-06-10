import { ScanningStatues } from "@/entities/scan";

export const errorMessageByStatus = {
    [ScanningStatues.FAILED]: 'Произошла непредвиденная ошибка. Повторите попытку позже',
    [ScanningStatues.ANALYSIS_FAILED]: 'Не удалось проанализировать состав. Повторите попытку позже',
    [ScanningStatues.RECOGNITION_FAILED]: 'Не удалось извлечь состав продукта. Попробуйте другую фотографию или повторите попытку позже',
};