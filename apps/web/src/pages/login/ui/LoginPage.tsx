import { ProtectedRoute, SignInWithGoogle } from "@/entities/auth";
import { RegistrationLink } from "./RegistrationLink";
import { AuthLayout } from '@/widgets/auth-layout';
import { NextPage } from 'next';
import { LoginForm } from './LoginForm';

export const LoginPage: NextPage = () => {

    return (
        <ProtectedRoute guestOnly>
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

                <p className="mt-8 text-center text-gray-600 text-sm">
                    Нет аккаунта?{" "}
                    <RegistrationLink />
                </p>
            </AuthLayout>
        </ProtectedRoute>
    );
};