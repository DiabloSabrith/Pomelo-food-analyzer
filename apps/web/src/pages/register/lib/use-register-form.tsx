import { authApi, useAuthStore } from "@/entities/auth";
import { refetchQuota } from "@/entities/quota";
import { getErrorFromResponse, parseValidationErrors } from "@/shared/api/errors";
import { ROUTES } from "@/shared/consts";
import { useReachGoalCallback } from "@/shared/yandex-metrika/lib";
import { useRouter, useSearchParams } from "next/navigation";
import React, { useState } from "react";
import { z } from "zod";

// Define validation schema using zod
const registerSchema = z
    .object({
        email          : z.email("Кажется, email введён некорректно. Проверьте, пожалуйста.")
                          .min(1, "Введите ваш email"),
        password       : z.string()
                          .min(6, "Пароль должен быть не менее 6 символов")
                          .max(100, "Воу, слишком длинный пароль"),
        confirmPassword: z.string()
                          .min(1, "Подтвердите ваш пароль"),
        acceptedTerms  : z.literal(true, "Вы должны принять условия использования"),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: "Пароли не совпадают",
        path   : ["confirmPassword"],
    });

type Errors = {
    [key: 'general' | string]: string;
};

export const useRegisterForm = () => {
    const authStore = useAuthStore();
    const router = useRouter();
    const redirectUrl = useSearchParams()?.get("redirect_url") ?? ROUTES.SCANNER;
    const reachGoal = useReachGoalCallback();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [acceptedTerms, setAcceptedTerms] = useState(false);

    const [isLoading, setIsLoading] = useState(false);
    const [errors, setErrors] = useState<Errors>();

    // Client-side validation
    const validateForm = (): boolean => {
        try {
            registerSchema.parse({ email, password, confirmPassword, acceptedTerms });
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
            await authStore.register({ email, password });
            reachGoal('register-by-login');

            // Refetch quota because auth user has different limits
            await refetchQuota();
            
            router.push(redirectUrl);
        } catch (err: any) {
            const error = getErrorFromResponse(err);
            setErrors({
                // Show general message only if no field-specific errors
                general: !error.details ? error.message : '',
                ...error.details
            });
        } finally {
            setIsLoading(false);
        }
    };

    return {
        email,
        setEmail,
        password,
        setPassword,
        confirmPassword,
        setConfirmPassword,
        acceptedTerms,
        setAcceptedTerms,

        isLoading,
        errors,
        handleSubmit,
        validateForm,
    };
};
