'use client';

import { useSubscription } from "@/entities/subscription";
import { ROUTES } from "@/shared/consts";
import { useReachGoalCallback, useReachGoalEffect } from "@/shared/yandex-metrika/lib";
import Link from "next/link";
import { FC } from "react";
import { twJoin } from "tailwind-merge";

export const SubscriptionAd: FC = () => {
    const reachGoal = useReachGoalCallback();
    const {data: subscription} = useSubscription();

    const handleClick = () => reachGoal('click-menu-subscription-widget');
    useReachGoalEffect('view-menu-subscription-widget');

    // TODO: come up with a better way to hide this block without layout shift (and remain force-static)
    if (subscription?.isActive) return null;

    return (
        <Link
            href={ROUTES.SUBSCRIPTION}
            className={twJoin(
                "mb-6 rounded-3xl bg-gradient-to-r from-[color:var(--color-primary-green)] to-[color:var(--color-background-lightgreen)] shadow-xl",
                "p-4 flex gap-4 justify-between no-underline h-full items-center sm:flex-row flex-col align-items"
            )}
            onClick={handleClick}
        >
            <div className="flex mb-2 flex-col">
                <h2 className="text-2xl font-bold text-title-white">Подписка Pomelo Plus</h2>
                <p className="text-title-white opacity-80">Бесконечные сканирования и ИИ анализ</p>
            </div>
            <div>
                <h3 className="text-4xl font-bold text-title-white">299р/мес</h3>
            </div>
        </Link>
    );
}