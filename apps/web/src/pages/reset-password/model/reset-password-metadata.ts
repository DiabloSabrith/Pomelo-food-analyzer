import { ROUTES } from "@/shared/consts";
import type { Metadata } from 'next';

export async function generateResetPasswordMetadata(): Promise<Metadata> {
    return {
        title: 'Восстановление пароля',
        description: 'Если вы забыли свой пароль от аккаунта Pomelo, вы можете восстановить его здесь, следуя простым инструкциям.',
        alternates: {
            canonical: ROUTES.AUTH_RESET_PASSWORD,
        },
    };
}