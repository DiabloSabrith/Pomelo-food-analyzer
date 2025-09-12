import { AuthLayout } from '@/widgets/auth-layout';
import { NextPage } from 'next';
import { LoginForm } from './LoginForm';

export const LoginPage: NextPage = () => {
    return (
        <AuthLayout 
            title="Войдите в аккаунт"
            description="Чтобы настроить сканнер, например, добавить предупреждения о сахаре или аллергенах"
        >
            <LoginForm />
        </AuthLayout>
    );
};