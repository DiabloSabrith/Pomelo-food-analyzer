import { ROUTES } from "@/shared/consts";
import type { Metadata } from 'next';

export async function generateProfileMetadata(): Promise<Metadata> {
    return {
        title: 'Профиль и настройки',
        alternates: {
            canonical: ROUTES.PROFILE,
        },
    };
}