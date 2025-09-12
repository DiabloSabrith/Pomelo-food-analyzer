'use client';

import { authApi } from '@/entities/auth';
import { ROUTES } from "@/shared/consts/routes";
import { GreenButton } from "@/shared/ui/buttons/GreenButton";
import { Button } from "@heroui/button";
import { Checkbox } from "@heroui/checkbox";
import { Form } from "@heroui/form";
import { Input } from "@heroui/input";
import { Link } from "@heroui/link";
import { useState } from "react";
import { useRouter } from 'next/navigation';
import { FaGoogle } from "react-icons/fa";

export const RegisterForm = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [agreedToTerms, setAgreedToTerms] = useState(false);
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        
        if (!agreedToTerms) {
            alert('Необходимо принять условия использования');
            return;
        }
        
        setIsLoading(true);
        const formData = new FormData(e.currentTarget);
        const data = Object.fromEntries(formData.entries());

        if (data.password !== data.passwordConfirmation) {
            console.error("Passwords do not match");
            setIsLoading(false);
            return;
        }

        try {
            await authApi.register({
                email: data.email as string,
                password: data.password as string,
            });
            router.push(ROUTES.AUTH_LOGIN);
        } catch (error) {
            console.error("Registration failed", error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="w-full max-w-md mx-auto">
            <h1 className="text-gray-900 text-3xl font-semibold text-center mb-4 font-sans">
                Создайте аккаунт
            </h1>
            <p className="text-gray-600 text-center text-sm mb-8 text-pretty leading-tight">
                чтобы сохранять результаты сканирований и настраивать диету
            </p>
            <Form
                className="flex flex-col gap-4 w-full"
                onSubmit={handleSubmit}
            >
                <div className="space-y-4 w-full">
                    <Input
                        isRequired
                        variant="bordered"
                        size="lg"
                        radius="lg"
                        name="email"
                        placeholder="Введите ваш email"
                        type="email"
                        disabled={isLoading}
                        classNames={{
                            inputWrapper: "bg-gray-50 border border-gray-200 hover:border-gray-300 focus-within:border-accent-green focus-within:bg-white shadow-sm hover:shadow-md transition-all duration-200",
                            input: "text-gray-800 placeholder:text-gray-500"
                        }}
                    />

                    <Input
                        isRequired
                        variant="bordered"
                        size="lg"
                        radius="lg"
                        name="password"
                        placeholder="Пароль (минимум 6 символов)"
                        type="password"
                        disabled={isLoading}
                        classNames={{
                            inputWrapper: "bg-gray-50 border border-gray-200 hover:border-gray-300 focus-within:border-accent-green focus-within:bg-white shadow-sm hover:shadow-md transition-all duration-200",
                            input: "text-gray-800 placeholder:text-gray-500"
                        }}
                    />

                    <Input
                        isRequired
                        variant="bordered"
                        size="lg"
                        radius="lg"
                        name="passwordConfirmation"
                        placeholder="Подтвердите пароль"
                        type="password"
                        disabled={isLoading}
                        classNames={{
                            inputWrapper: "bg-gray-50 border border-gray-200 hover:border-gray-300 focus-within:border-accent-green focus-within:bg-white shadow-sm hover:shadow-md transition-all duration-200",
                            input: "text-gray-800 placeholder:text-gray-500"
                        }}
                    />
                </div>

                <div className="flex items-center mt-6 w-full">
                    <Checkbox
                        size="sm"
                        isSelected={agreedToTerms}
                        onValueChange={setAgreedToTerms}
                        classNames={{
                            wrapper: "before:border-gray-300",
                            icon: "text-white",
                            label: "text-gray-700 text-sm"
                        }}
                    >
                        Согласен с{" "}
                        <Link 
                            href={ROUTES.AUTH_TERMS}
                            className="text-accent-green hover:text-accent-coral transition-colors duration-200"
                        >
                            условиями
                        </Link>
                    </Checkbox>
                </div>

                <div className="pt-6 w-full">
                    <GreenButton 
                        type="submit" 
                        size="lg"
                        radius="lg"
                        className="w-full h-12 font-semibold text-white text-base uppercase tracking-wide shadow-lg hover:shadow-xl transition-all duration-200"
                        disabled={isLoading}
                    >
                        {isLoading ? "Создание..." : "Создать аккаунт"}
                    </GreenButton>
                </div>
            </Form>

            <div className="flex items-center my-8">
                <div className="flex-1 border-t border-gray-300"></div>
                <span className="px-4 text-gray-500 text-sm">или</span>
                <div className="flex-1 border-t border-gray-300"></div>
            </div>

            <div className="mt-6">
                <Button 
                    variant="bordered"
                    size="lg"
                    radius="lg"
                    className="w-full h-12 border-2 border-gray-200 hover:border-gray-300 font-semibold text-gray-700 bg-white hover:bg-gray-50"
                    disabled={isLoading}
                    startContent={
                        <FaGoogle />
                    }
                >
                    Войти с помощью Google
                </Button>
            </div>

            <div className="text-center mt-8">
                <p className="text-gray-600 text-sm">
                    Уже есть аккаунт?{" "}
                    <Link 
                        href={ROUTES.AUTH_LOGIN} 
                        className="text-accent-green font-medium hover:text-accent-coral transition-colors duration-200 hover:underline"
                    >
                        Войти
                    </Link>
                </p>
            </div>
        </div>
    );
};
