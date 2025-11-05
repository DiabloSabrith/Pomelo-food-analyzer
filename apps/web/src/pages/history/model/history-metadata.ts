import { ROUTES } from "@/shared/consts";
import type { Metadata } from 'next';

export async function generateHistoryMetadata(): Promise<Metadata> {
    return {
        title: 'История сканирований',
        description: 'Список продуктов, которые вы недавно сканировали, и результат анализа их состава',
        alternates: {
            canonical: ROUTES.HISTORY,
        },
    };
}