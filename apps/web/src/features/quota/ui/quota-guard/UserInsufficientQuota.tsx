'use client';
import { ROUTES } from "@/shared/consts";
import { ErrorCard } from "@/shared/ui/error/ErrorCard";
import { useReachGoalCallback, useReachGoalEffect } from "@/shared/yandex-metrika/lib";
import { FC } from 'react';

export const UserInsufficientQuota: FC = () => {
    useReachGoalEffect('user-out-of-scans');
    const reachGoal = useReachGoalCallback();

    return (
        <div className="absolute inset-0 bg-background-black flex-center">
            <ErrorCard
                title="На сегодня всё"
                message="У вас закончился лимит сканирований на сегодня. Приходите завтра или оформите подписку, чтобы сканировать продукты без ограничений!"
                buttonText="Оформить Pomelo Plus"
                href={ROUTES.SUBSCRIPTION}
                onPress={() => reachGoal('click-subscription-out-of-scans', {scans_left: 0})}
            />
        </div>
    );
}