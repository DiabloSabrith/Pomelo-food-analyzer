import type { Metadata } from 'next';

export async function generateProfileMetadata(): Promise<Metadata> {
    return {
        title: 'Профиль и настройки',
        description: 'В профиле Pomelo вы можете настроить ваши предпочтения, добавить предупреждение об аллергенах, наличии сахара или свинины',
    };
}