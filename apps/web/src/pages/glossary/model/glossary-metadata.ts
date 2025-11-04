import { ROUTES } from "@/shared/consts";
import type { Metadata } from 'next';

export async function generateGlossaryMetadata(): Promise<Metadata> {
    return {
        title: 'Глоссарий добавок',
        description: 'Список пищевых добавок с их описанием, классификацией по вредности и рекомендациями по употреблению.',
        alternates: {
            canonical: ROUTES.GLOSSARY,
        },
    };
}