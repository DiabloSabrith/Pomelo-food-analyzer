import { ProtectedRoute, SignInWithGoogle } from "@/entities/auth";
import { LoginLink } from "./LoginLink";
import { AuthLayout } from '@/widgets/auth-layout';
import { NextPage } from 'next';
import { RegisterForm } from './RegisterForm';

export const RegisterPage: NextPage = () => {
    return (
        <ProtectedRoute guestOnly>
            <AuthLayout
                title="Создайте аккаунт"
                description="чтобы сохранять результаты сканирований и настраивать диету"
            >
                <RegisterForm />

                <div className="flex items-center my-4">
                    <div className="flex-1 border-t border-gray-300"></div>
                    <span className="px-4 text-gray-500 text-sm">или</span>
                    <div className="flex-1 border-t border-gray-300"></div>
                </div>

                <SignInWithGoogle />

                <p className="mt-6 text-gray-600 text-sm text-center">
                    Уже есть аккаунт?{" "}
                    <LoginLink />
                </p>
            </AuthLayout>
        </ProtectedRoute>
    );
};
