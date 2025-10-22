import type { Metadata } from 'next';

export async function generateTermsMetadata(): Promise<Metadata> {
    return {
        title: 'Условия использования',
        description: 'Условия использования приложения Pomelo для сканирования продуктов питания',
        alternates: {
            canonical: '/auth/terms',
        },
    };
}
