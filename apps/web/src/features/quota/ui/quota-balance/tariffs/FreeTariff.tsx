'use client';

import { ROUTES } from "@/shared/consts";
import { dateDiff } from "@/shared/lib/dates";
import { midnight } from "@/shared/lib/dates/dates";
import { useReachGoalCallback, useReachGoalEffect } from "@/shared/yandex-metrika/lib";
import Link from "next/link";
import { FC } from 'react';
import { Quota } from "@app/interfaces";
import { GreenButton } from "@/shared/ui/buttons";
import { IoSparkles, IoRefresh, IoCheckmarkCircle } from "react-icons/io5";

interface FreeTariffProps {
    quota: Quota;
}

export const FreeTariff: FC<FreeTariffProps> = ({ quota }) => {
    useReachGoalEffect('view-quota-balance-widget');
    const reachGoal = useReachGoalCallback();

    const wait = dateDiff(new Date, midnight);
    const waitString = wait.diffHours > 0 ? `${wait.diffHours}ч` : `${wait.diffMinutes}м`;

    return (
        <div className="px-1.5 py-4">
            <div className="mb-4">
                <h1 className="text-2xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                    Бесплатный тариф
                </h1>
                <p className="text-gray-400 text-sm mt-2">
                    Доступно сегодня: {quota.balance} {quota.balance === 1 ? 'сканирование' : 'сканирования'} <br/>
                    Оформите подписку и получите больше:
                </p>
            </div>

            <div className="space-y-3 mb-6">
                <div className="flex items-start gap-3 text-sm text-gray-300">
                    <IoCheckmarkCircle className="text-primary-green mt-0.5 flex-shrink-0" size={18} />
                    <span>Безлимитные сканы</span>
                </div>
                <div className="flex items-start gap-3 text-sm text-gray-300">
                    <IoCheckmarkCircle className="text-primary-green mt-0.5 flex-shrink-0" size={18} />
                    <span>Нейро-анализ состава</span>
                </div>
                <div className="flex items-start gap-3 text-sm text-gray-300">
                    <IoCheckmarkCircle className="text-primary-green mt-0.5 flex-shrink-0" size={18} />
                    <span>Ускоренное сканирование</span>
                </div>
            </div>

            <GreenButton
                className="w-full shadow-lg"
                as={Link}
                href={ROUTES.SUBSCRIPTION}
                onPress={() => {
                    reachGoal(
                        'click-quota-balance-subscription',
                        {scans_left: quota.balance}
                    );
                }}
            >
                <IoSparkles className="mr-2" size={20} />
                Pomelo Plus
            </GreenButton>

            <p className="text-xs text-gray-300 flex-center mt-4">
                <IoRefresh className="inline mr-1" size={14} />
                Новые сканы будут доступны через {waitString}
            </p>
        </div>
    );
};
