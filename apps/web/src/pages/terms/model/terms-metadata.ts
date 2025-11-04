import { ROUTES } from "@/shared/consts";
import type { Metadata } from 'next';

export async function generateTermsMetadata(): Promise<Metadata> {
    return {
        title: 'Условия использования',
        description: 'Условия использования приложения Pomelo для сканирования продуктов питания',
        alternates: {
            canonical: ROUTES.AUTH_TERMS,
        },
    };
}
