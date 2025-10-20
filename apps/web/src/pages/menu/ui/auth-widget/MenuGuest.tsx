'use client'
import { ROUTES } from "@/shared/consts";
import { InternalBackButton } from "@/shared/ui/back-button/ui/InternalBackButton";
import { useReachGoalCallback } from "@/shared/yandex-metrika/lib";
import Link from "next/link";
import { FC } from 'react';

export const MenuGuest: FC = () => {
    const reachGoal = useReachGoalCallback();
    const handleClick = () => reachGoal('click-menu-auth');

    return (
        <div
            className="flex items-center justify-between sm:justify-start sm:gap-4 w-full rounded-3xl bg-white p-6 shadow-sm"
        >
            <InternalBackButton/>

            <div className="space-y-2 text-start">
                <h1 className="text-2xl font-bold text-background-dark">
                    Войдите в аккаунт
                </h1>

                <p>
                    <Link
                        className="text-primary-green"
                        href={ROUTES.AUTH_LOGIN}
                        onClick={handleClick}
                    >
                        Вход
                    </Link>

                    <span className="mx-2">|</span>

                    <Link
                        className="text-primary-green"
                        href={ROUTES.AUTH_REGISTER}
                        onNavigate={handleClick}
                    >
                        Регистрация
                    </Link>
                </p>
            </div>
        </div>
    );
}