import { ROUTES } from "@/shared/consts";
import type { Metadata } from 'next';

export async function generateDietMetadata(): Promise<Metadata> {
    return {
        title: 'Настройка диеты',
        description: 'Если у вас есть пищевые ограничения (аллергии, сахарный диабет, веганство, харам и т.д.), вы можете указать их в настройках диеты, чтобы Pomelo учитывал их при анализе состава продуктов.',
        alternates: {
            canonical: ROUTES.DIET,
        },
    };
}