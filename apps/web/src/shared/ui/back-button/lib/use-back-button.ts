'use client';

import { useRouter } from "next/navigation";
import { useCallback } from "react";
import { ROUTES } from "@/shared/consts/routes";

interface UseBackButtonProps {
    backUrl?: string;
    fallbackUrl?: string;
}

export const useBackButton = ({ 
    backUrl, 
    fallbackUrl = ROUTES.HOME 
}: UseBackButtonProps = {}) => {
    const router = useRouter();

    const handleBack = useCallback(() => {
        if (backUrl) {
            // Если передан конкретный URL, переходим по нему
            router.push(backUrl);
        } else {
            // Попробуем вернуться назад через history
            // Если history пустая, перейдем на fallback URL
            if (window.history.length > 1) {
                router.back();
            } else {
                router.push(fallbackUrl);
            }
        }
    }, [backUrl, fallbackUrl, router]);

    return { handleBack };
};
