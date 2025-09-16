'use client';

import { authApi, useAuthStore } from "@/entities/auth";
import { ROUTES } from "@/shared/consts/routes";
import { GreenButton } from "@/shared/ui/buttons/GreenButton";
import { Button } from "@heroui/button";
import { Form } from "@heroui/form";
import { Input } from "@heroui/input";
import { Link } from "@heroui/link";
import { AxiosError } from "axios";
import { useRouter } from "next/navigation";
import { useState } from "react";

interface ValidationErrors {
    email?: string;
    password?: string;
    general?: string;
}

export const LoginForm = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [errors, setErrors] = useState<ValidationErrors>({});
    const router = useRouter();
    const authStore = useAuthStore();

    // Client-side validation functions
    const validateEmail = (email: string): string | undefined => {
        if (!email) return 'Email is required';
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) return 'Please enter a valid email address';
        return undefined;
    };

    const validatePassword = (password: string): string | undefined => {
        if (!password) return 'Password is required';
        if (password.length < 6) return 'Password must be at least 6 characters long';
        return undefined;
    };

    const validateForm = (email: string, password: string): ValidationErrors => {
        const errors: ValidationErrors = {};
        
        const emailError = validateEmail(email);
        if (emailError) errors.email = emailError;
        
        const passwordError = validatePassword(password);
        if (passwordError) errors.password = passwordError;
        
        return errors;
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setErrors({}); // Clear previous errors
        
        setIsLoading(true);
        const formData = new FormData(e.currentTarget);
        const email = formData.get('email') as string;
        const password = formData.get('password') as string;

        // Client-side validation
        const validationErrors = validateForm(email, password);
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            setIsLoading(false);
            return;
        }

        try {
            await authApi.login({ email, password });
            await authStore.refetchUser();
            router.push(ROUTES.HOME);
        } catch (error) {
            console.error("Login failed", error);
            
            // Handle backend validation errors
            if (error instanceof AxiosError && error.response?.data) {
                const backendErrors = error.response.data;
                
                if (backendErrors.message) {
                    if (Array.isArray(backendErrors.message)) {
                        // Handle class-validator errors array
                        const errorObj: ValidationErrors = {};
                        backendErrors.message.forEach((msg: string) => {
                            if (msg.includes('email')) {
                                errorObj.email = msg;
                            } else if (msg.includes('password')) {
                                errorObj.password = msg;
                            } else {
                                errorObj.general = msg;
                            }
                        });
                        setErrors(errorObj);
                    } else {
                        // Handle single error message
                        setErrors({ general: backendErrors.message });
                    }
                } else {
                    setErrors({ general: 'Authentication failed. Please check your credentials.' });
                }
            } else {
                setErrors({ general: 'Network error. Please try again.' });
            }
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <>
            <Form
                className="flex flex-col gap-4 w-full"
                onSubmit={handleSubmit}
            >
                {/* General error message */}
                {errors.general && (
                    <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm w-full">
                        {errors.general}
                    </div>
                )}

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
                        isInvalid={!!errors.email}
                        errorMessage={errors.email}
                        validationBehavior="native"
                        classNames={{
                            inputWrapper: `bg-gray-50 border ${errors.email ? 'border-red-300' : 'border-gray-200'} hover:border-gray-300 focus-within:border-accent-green focus-within:bg-white shadow-sm hover:shadow-md transition-all duration-200`,
                            input: "text-gray-800 placeholder:text-gray-500",
                            errorMessage: "text-red-500 text-xs mt-1"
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
                        isInvalid={!!errors.password}
                        errorMessage={errors.password}
                        validationBehavior="native"
                        classNames={{
                            inputWrapper: `bg-gray-50 border ${errors.password ? 'border-red-300' : 'border-gray-200'} hover:border-gray-300 focus-within:border-accent-green focus-within:bg-white shadow-sm hover:shadow-md transition-all duration-200`,
                            input: "text-gray-800 placeholder:text-gray-500",
                            errorMessage: "text-red-500 text-xs mt-1"
                        }}
                    />
                </div>

                <div className="flex justify-end my-4 w-full">
                    <Link 
                        href={ROUTES.AUTH_RESET_PASSWORD}
                        className="text-gray-600 hover:text-accent-green text-sm transition-colors duration-200"
                    >
                        Восстановить пароль
                    </Link>
                </div>

                <GreenButton
                    type="submit"
                    size="lg"
                    radius="lg"
                    className="w-full h-12 font-semibold text-white text-base uppercase tracking-wide shadow-lg hover:shadow-xl transition-all duration-200"
                    disabled={isLoading}
                >
                    {isLoading ? "Вход..." : "Войти"}
                </GreenButton>
            </Form>

            <div className="flex items-center my-8">
                <div className="flex-1 border-t border-gray-300"></div>
                <span className="px-4 text-gray-500 text-sm">или</span>
                <div className="flex-1 border-t border-gray-300"></div>
            </div>

            <Button
                variant="bordered"
                size="lg"
                radius="lg"
                className="w-full h-12 border-2 border-gray-200 hover:border-gray-300 font-semibold text-gray-700 bg-white hover:bg-gray-50"
                disabled={isLoading}
                startContent={
                    <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                            fill="#4285F4"
                        />
                        <path
                            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                            fill="#34A853"
                        />
                        <path
                            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                            fill="#FBBC05"
                        />
                        <path
                            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                            fill="#EA4335"
                        />
                    </svg>
                }
            >
                Войти с помощью Google
            </Button>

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
        </>
    );
};
