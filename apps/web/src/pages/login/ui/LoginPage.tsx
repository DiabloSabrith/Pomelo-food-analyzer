import { SignInWithGoogle } from "@/entities/auth";
import { ROUTES } from "@/shared/consts";
import { AuthLayout } from '@/widgets/auth-layout';
import { Button } from "@heroui/button";
import { Link } from "@heroui/link";
import { NextPage } from 'next';
import { LoginForm } from './LoginForm';

export const LoginPage: NextPage = () => {
    return (
        <AuthLayout 
            title="Войдите в аккаунт"
            description="Чтобы настроить сканнер, например, добавить предупреждения о сахаре или аллергенах"
        >
            <LoginForm />

            <div className="flex items-center my-8">
                <div className="flex-1 border-t border-gray-300"></div>
                <span className="px-4 text-gray-500 text-sm">или</span>
                <div className="flex-1 border-t border-gray-300"></div>
            </div>

            <SignInWithGoogle />

            <div className="text-center mt-8">
                <p className="text-gray-600 text-sm">
                    Нет аккаунта?{" "}
                    <Link
                        href={ROUTES.AUTH_REGISTER}
                        className="text-accent-green font-medium transition-colors duration-200 hover:underline"
                    >
                        Зарегистрироваться
                    </Link>
                </p>
            </div>
        </AuthLayout>
    );
};