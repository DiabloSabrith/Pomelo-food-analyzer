import { authApi, useAuthStore } from "@/entities/auth";
import { parseValidationErrors } from "@/shared/api/parse-validation-errors";
import { ROUTES } from "@/shared/consts";
import { useRouter, useSearchParams } from "next/navigation";
import React, { useState } from "react";
import { z } from "zod";

// Define validation schema using zod
const loginSchema = z.object({
    email   : z.email("Кажется, email введён некорректно. Проверьте, пожалуйста.")
               .min(1, "Введите ваш email"),
    password: z.string()
               .min(6, "Пароль должен быть не менее 6 символов")
               .max(100, "Воу, слишком длинный пароль")
});

type Errors = {
    [key: 'general' | string]: string;
};

export const useLoginForm = () => {
    const authStore = useAuthStore();
    const router = useRouter();
    const redirectUrl = useSearchParams()?.get("redirect_url") ?? ROUTES.HOME;

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [errors, setErrors] = useState<Errors>();

    // Client-side validation
    const validateForm = (): boolean => {
        try {
            loginSchema.parse({ email, password });
            setErrors(undefined);
            return true;
        } catch (error) {
            if (error instanceof z.ZodError) {
                const errors: Errors = {};
                error.issues.forEach((issue) => {
                    if (issue.path && issue.path.length > 0) {
                        errors[issue.path[0].toString()] = issue.message;
                    }
                });
                setErrors(errors);
            }
            return false;
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Reset previous errors
        setErrors(undefined);

        // Validate form
        if (!validateForm()) return;

        setIsLoading(true);

        try {
            await authStore.login({ email, password });
            router.push(redirectUrl);
        } catch (error: any) {
            // Handle server-side validation errors
            if (error.response?.data?.message) {
                const errorMessages = parseValidationErrors(error.response?.data);
                setErrors(errorMessages);
            } else {
                setErrors({
                    general: error.message || "Не удалось обработать запрос. Попробуйте позже"
                });
            }
        } finally {
            setIsLoading(false);
        }
    };

    return {
        email,
        setEmail,
        password,
        setPassword,
        isLoading,
        errors,
        handleSubmit,
        validateForm,
    };
};
