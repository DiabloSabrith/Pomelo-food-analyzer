import type { Metadata } from 'next';

export async function generateScannerMetadata(): Promise<Metadata> {
    return {
        title: 'Сканер',
        description: 'Отсканируйте этикетку с составом продукта и получите подробный анализ добавок с описанием их пользы и вреда',
        keywords: 'анализ состава продуктов, приложение е добавки, yuka, пищевые добавки, добавкам нет, е добавки, список вредных добавок, состав продуктов онлайн',
    };
}