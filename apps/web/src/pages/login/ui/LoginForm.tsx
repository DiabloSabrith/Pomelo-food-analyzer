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


        </>
    );
};
