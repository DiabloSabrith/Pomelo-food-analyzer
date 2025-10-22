import type { Metadata } from 'next';

export async function generateHomeMetadata(): Promise<Metadata> {
    return {
        title: 'Главная | Pomelo - анализ состава продуктов',
        alternates: {
            canonical: "/",
        },
    };
}