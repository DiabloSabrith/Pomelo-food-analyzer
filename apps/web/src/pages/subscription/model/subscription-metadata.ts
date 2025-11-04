import { ROUTES } from "@/shared/consts";
import type { Metadata } from 'next';

export async function generateSubscriptionMetadata(): Promise<Metadata> {
    return {
        title: 'Подписка Pomelo Plus - получите доступ к премиум возможностям Pomelo',
        description: 'Получите доступ к премиум возможностям Pomelo Plus: безлимитные сканирования, AI-анализ состава от нейросети-нутрициолога, детальная настройка диеты, ускоренное сканирование.',
        alternates: {
            canonical: ROUTES.SUBSCRIPTION,
        },
    };
}

