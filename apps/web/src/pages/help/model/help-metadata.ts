import type { Metadata } from 'next';

export async function generateHelpMetadata(): Promise<Metadata> {
    return {
        title: 'Помощь',
        alternates: {
            canonical: '/help',
        },
    };
}