import type { Metadata } from 'next';

export async function generateMenuMetadata(): Promise<Metadata> {
    return {
        title: 'Меню',
        alternates: {
            canonical: '/menu',
        },
    };
}