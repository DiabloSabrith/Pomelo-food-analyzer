import { SignInWithGoogle } from "@/entities/auth";
import { ROUTES } from "@/shared/consts";
import { AuthLayout } from '@/widgets/auth-layout';
import { Button } from "@heroui/button";
import { Link } from "@heroui/link";
import { NextPage } from 'next';
import { FaGoogle } from "react-icons/fa";
import { RegisterForm } from './RegisterForm';

export const RegisterPage: NextPage = () => {
    return (
        <AuthLayout 
            title="Создайте аккаунт"
            description="чтобы сохранять результаты сканирований и настраивать диету"
        >
            <RegisterForm />

            <div className="flex items-center my-8">
                <div className="flex-1 border-t border-gray-300"></div>
                <span className="px-4 text-gray-500 text-sm">или</span>
                <div className="flex-1 border-t border-gray-300"></div>
            </div>

            <SignInWithGoogle />

            <p className="mt-8 text-gray-600 text-sm text-center">
                Уже есть аккаунт?{" "}
                <Link
                    href={ROUTES.AUTH_LOGIN}
                    className="text-accent-green font-medium hover:underline"
                >
                    Войти
                </Link>
            </p>
        </AuthLayout>
    );
};
