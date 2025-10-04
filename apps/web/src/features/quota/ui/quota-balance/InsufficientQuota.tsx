'use client';
import { useQuota } from "@/entities/quota";
import { ROUTES } from "@/shared/consts";
import { BgBlur } from "@/shared/ui/BgBlur";
import { ErrorCard } from "@/shared/ui/error/ErrorCard";
import { FC } from 'react';

export const InsufficientQuota: FC = () => {
    const {data} = useQuota();

    if(!data) return null;
    if (data.quota.balance > 0) return null;

    // Message for users with account
    if(data.quota.userId)
        return (
            <BgBlur>
                <ErrorCard
                    title="На сегодня всё"
                    message="У вас закончился лимит сканирвоаний на сегодня. Приходите завтра или оформите подписку, чтобы сканировать продукты без ограничений!"
                    buttonText="Что входит в подписку"
                    href={ROUTES.SUBSCRIPTION}
                />
            </BgBlur>
        );

    // Message for guest users
    return (
        <BgBlur>
            <ErrorCard
                title="Войдите в аккаунт"
                message="Чтобы продолжить сканировать товары, нужно создать аккаунт. Это бесплатно ;)"
                buttonText="Создать аккаунт"
                href={ROUTES.AUTH_REGISTER}
            />
        </BgBlur>
    );
}