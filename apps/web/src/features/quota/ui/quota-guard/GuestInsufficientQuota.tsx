'use client';
import { ROUTES } from "@/shared/consts";
import { BgBlur } from "@/shared/ui/BgBlur";
import { ErrorCard } from "@/shared/ui/error/ErrorCard";
import { useReachGoalEffect } from "@/shared/yandex-metrika/lib";
import { FC } from 'react';

export const GuestInsufficientQuota: FC = () => {
    useReachGoalEffect('guest-insufficient-quota');

    return (
        <div className="absolute inset-0 bg-primary-dark flex-center">
            <ErrorCard
                title="Войдите в аккаунт"
                message="Чтобы продолжить сканировать товары, нужно создать аккаунт. Это бесплатно ;)"
                buttonText="Создать аккаунт"
                href={ROUTES.AUTH_REGISTER}
            />
        </div>
    );
}