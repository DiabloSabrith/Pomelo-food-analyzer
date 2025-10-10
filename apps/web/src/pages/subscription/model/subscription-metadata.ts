import type { Metadata } from 'next';

export async function generateSubscriptionMetadata(): Promise<Metadata> {
    return {
        title: 'Pomelo Plus Подписка - получите доступ к премиум возможностям Pomelo',
        description: 'Получите доступ к премиум возможностям Pomelo Plus: безлимитные сканирования, AI-анализ состава, детальная настройка диеты, ускоренное сканирование.',
    };
}

