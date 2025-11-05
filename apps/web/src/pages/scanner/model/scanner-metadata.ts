import { ROUTES } from "@/shared/consts";
import type { Metadata } from 'next';

export async function generateScannerMetadata(): Promise<Metadata> {
    return {
        title: 'Сканер',
        description: 'Отсканируйте этикетку с составом продукта и получите подробный анализ пищевых добавок с описанием их пользы и вреда. Получите дополнительные рекомендации от нейросети-нутрициолога.',
        alternates: {
            canonical: ROUTES.SCANNER,
        },
    };
}