import type { Metadata } from 'next';

export async function generateLoginMetadata(): Promise<Metadata> {
    return {
        title: 'Авторизация',
        description: 'Войдите в аккаунт Pomelo ID, чтобы получить доступ к облачным сохранениям и персональным настройкам',
        alternates: {
            canonical: '/auth/login',
        },
    };
}