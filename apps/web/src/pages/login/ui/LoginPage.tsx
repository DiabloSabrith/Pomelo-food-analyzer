'use client';

import { authApi } from "@/entities/auth";
import { GreenButton } from "@/shared/ui/buttons/GreenButton";
import { Button } from "@heroui/button";
import { Checkbox } from "@heroui/checkbox";
import { Form } from "@heroui/form";
import { Input } from "@heroui/input";
import { Link } from "@heroui/link";
import { NextPage } from 'next';
import { useRouter } from "next/navigation";
import { useState } from "react";
import Image from "next/image";
import { FaArrowLeft, FaGoogle  } from "react-icons/fa";

export const LoginPage: NextPage = ({}) => {
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsLoading(true);
        const formData = new FormData(e.currentTarget);
        const data = Object.fromEntries(formData.entries());

        try {
            await authApi.login({
                email: data.email as string,
                password: data.password as string,
            });
            router.push('/');
        } catch (error) {
            console.error("Login failed", error);
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div className="bg-white h-screen flex flex-col">
            <div className="absolute top-0 left-0 w-full h-screen bg-gradient-to-br from-accent-green via-emerald-500 to-accent-lightgreen">
                <Image
                    src="/images/fresh.png"
                    alt="Authentication"
                    fill
                    className="object-cover"
                    priority
                />
                <Button 
                    isIconOnly
                    onPress={() => router.push('/')}
                    variant="flat"
                    className="absolute top-6 left-6 w-14 h-14 bg-gray-600/30 backdrop-blur-lg border border-white/40 shadow-lg active:scale-95 active:bg-white/35 transition-all duration-150 z-50"
                    radius="full"
                >
                    <FaArrowLeft className="text-white text-lg drop-shadow-md" />
                </Button>
            </div>
            
            <div className="flex-1 min-h-24"></div>
            
            <div className="px-6 py-8 bg-white rounded-t-4xl relative z-10 shadow-2xl">
                 <div className="w-full max-w-md mx-auto">
                    <h1 className="text-gray-900 text-3xl font-semibold text-center mb-4 font-sans">
                        Войдите в аккаунт
                    </h1>
                    <p className="text-gray-600 text-center text-sm mb-8 text-pretty leading-tight">
                        Чтобы настроить сканнер, например, добавить предупреждения о сахаре или аллергенах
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
                                placeholder="Пароль"
                                type="password"
                                disabled={isLoading}
                                classNames={{
                                    inputWrapper: "bg-gray-50 border border-gray-200 hover:border-gray-300 focus-within:border-accent-green focus-within:bg-white shadow-sm hover:shadow-md transition-all duration-200",
                                    input: "text-gray-800 placeholder:text-gray-500"
                                }}
                            />
                        </div>

                        <div className="flex items-center justify-between mt-6 w-full">
                            <Checkbox
                                size="sm"
                                name="remember"
                                classNames={{
                                    wrapper: "before:border-gray-300",
                                    icon: "text-white",
                                    label: "text-gray-700 text-sm"
                                }}
                            >
                                Запомнить меня
                            </Checkbox>
                            <Link 
                                href="/auth/recovery" 
                                className="text-gray-600 hover:text-accent-green text-sm transition-colors duration-200"
                            >
                                Восстановить пароль
                            </Link>
                        </div>

                        <div className="pt-6 w-full">
                            <GreenButton 
                                type="submit" 
                                size="lg"
                                radius="lg"
                                className="w-full h-12 font-semibold text-white text-base uppercase tracking-wide shadow-lg hover:shadow-xl transition-all duration-200"
                                disabled={isLoading}
                            >
                                {isLoading ? "Вход..." : "Войти"}
                            </GreenButton>
                        </div>
                    </Form>

                    <div className="flex items-center my-8">
                        <div className="flex-1 border-t border-gray-300"></div>
                        <span className="px-4 text-gray-500 text-sm">или войти через</span>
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
                            Нет аккаунта?{" "}
                            <Link 
                                href="/auth/register" 
                                className="text-accent-green font-medium hover:text-accent-coral transition-colors duration-200 hover:underline"
                            >
                                Зарегистрироваться
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};