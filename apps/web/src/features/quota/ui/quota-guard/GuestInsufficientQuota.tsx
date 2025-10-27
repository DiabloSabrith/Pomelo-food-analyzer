'use client';
import { ROUTES } from "@/shared/consts";
import { ErrorCard } from "@/shared/ui/error/ErrorCard";
import { useReachGoalCallback, useReachGoalEffect } from "@/shared/yandex-metrika/lib";
import { FC } from 'react';

export const GuestInsufficientQuota: FC = () => {
    useReachGoalEffect('guest-out-of-scans');
    const reachGoal = useReachGoalCallback();

    return (
        <div className="absolute inset-0 bg-background-black flex-center">
            <ErrorCard
                title="Войдите в аккаунт"
                message="Чтобы продолжить сканировать товары, нужно создать аккаунт. Это бесплатно ;)"
                buttonText="Создать аккаунт"
                href={ROUTES.AUTH_REGISTER}
                onPress={() => reachGoal('click-register-out-of-scans', {scans_left: 0})}
            />
        </div>
    );
}