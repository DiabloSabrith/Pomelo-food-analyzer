'use client';

import { ROUTES } from "@/shared/consts";
import { useReachGoalCallback, useReachGoalEffect } from "@/shared/yandex-metrika/lib";
import Link from "next/link";
import { FC } from 'react';
import { Quota } from "@app/interfaces";
import { GreenButton } from "@/shared/ui/buttons";
import { IoSparkles, IoCheckmarkCircle } from "react-icons/io5";

interface GuestTariffProps {
    quota: Quota;
}

export const GuestTariff: FC<GuestTariffProps> = ({ quota }) => {
    useReachGoalEffect('view-quota-balance-widget');
    const reachGoal = useReachGoalCallback();

    return (
        <div className="px-1.5 py-4">
            <div className="mb-4">
                <h1 className="text-2xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                    Демо-режим
                </h1>
                <p className="text-gray-400 text-sm mt-2">
                    Доступно всего {quota.balance} {quota.balance === 1 ? 'сканирование' : 'сканирования'} <br/>
                    Зарегистрируйтесь и получите больше!
                </p>
            </div>

            <div className="space-y-3 mb-6">
                <div className="flex items-start gap-3 text-sm text-gray-300">
                    <IoCheckmarkCircle className="text-primary-green mt-0.5 flex-shrink-0" size={18} />
                    <span>Больше сканирований</span>
                </div>
                <div className="flex items-start gap-3 text-sm text-gray-300">
                    <IoCheckmarkCircle className="text-primary-green mt-0.5 flex-shrink-0" size={18} />
                    <span>Детальный анализ</span>
                </div>
                <div className="flex items-start gap-3 text-sm text-gray-300">
                    <IoCheckmarkCircle className="text-primary-green mt-0.5 flex-shrink-0" size={18} />
                    <span>Настройка диеты</span>
                </div>
            </div>

            <GreenButton
                className="w-full shadow-lg"
                as={Link}
                href={ROUTES.AUTH_REGISTER}
                onPress={() => {
                    reachGoal(
                        'click-quota-balance-register',
                        {scans_left: quota.balance}
                    );
                }}
            >
                <IoSparkles className="mr-2" size={20} />
                Создать аккаунт бесплатно
            </GreenButton>

            <p className="text-xs text-gray-300 text-center mt-4">
                Получайте бесплатные сканирования <br/>
                каждый день!
            </p>
        </div>
    );
};
