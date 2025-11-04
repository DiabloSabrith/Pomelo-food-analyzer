import { ROUTES } from "@/shared/consts";
import type { Metadata } from 'next';

export async function generateHomeMetadata(): Promise<Metadata> {
    return {
        title: 'Главная | Pomelo - анализ состава продуктов',
        description: 'Приложение для анализа состава продуктов по фотографии или тексту! Сфотографируйте этикетку и получите подробный отчёт прямо в магазине: опасные E-добавки, аллергены, сахар, консерванты, мясо, харам и халяль.',
        alternates: {
            canonical: ROUTES.HOME,
        },
    };
}