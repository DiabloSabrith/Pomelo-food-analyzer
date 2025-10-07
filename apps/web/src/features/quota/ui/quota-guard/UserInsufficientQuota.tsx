'use client';
import { ROUTES } from "@/shared/consts";
import { BgBlur } from "@/shared/ui/BgBlur";
import { ErrorCard } from "@/shared/ui/error/ErrorCard";
import { useReachGoalEffect } from "@/shared/yandex-metrika/lib";
import { FC } from 'react';

export const UserInsufficientQuota: FC = () => {
    useReachGoalEffect('user-insufficient-quota');

    return (
        <div className="absolute inset-0 bg-primary-dark flex-center">
            <ErrorCard
                title="На сегодня всё"
                message="У вас закончился лимит сканирований на сегодня. Приходите завтра или оформите подписку, чтобы сканировать продукты без ограничений!"
                buttonText="Что входит в подписку"
                href={ROUTES.SUBSCRIPTION}
            />
        </div>
    );
}