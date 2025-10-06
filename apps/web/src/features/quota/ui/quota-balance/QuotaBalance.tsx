'use client';

import { useQuota } from "@/entities/quota";
import { useAuthStore } from "@/entities/auth";
import { GreenButton } from "@/shared/ui/buttons";
import { Quota } from "@app/interfaces";
import {observer} from "mobx-react-lite";
import { QuotaBalanceSkeleton } from "@/features/quota/ui/quota-balance/QuotaBalanceSkeleton";
import { Popover, PopoverContent, PopoverTrigger } from "@heroui/react";
import { FC } from 'react';
import { twJoin } from "tailwind-merge";

const TariffRow: FC<{title: string, value: string}> = ({title, value}) => {
    return (
        <div className="">
            <span className="font-medium w-1/2 border-b border-dotted border-gray-600">{title}</span>
            <span className="w-1/2">{value}</span>
        </div>
    );
}

export const Tariff: FC<{quota: Quota}> = observer(({quota}) => {
    const authStore = useAuthStore();

    return (
        <div className="p-4">

            <h1 className="text-2xl font-bold">
                {quota.guestId && 'Демо'}
                {quota.userId && 'Стандартный'}
                {quota.aiAnalysisAvailable && 'Pomelo Plus'}
            </h1>

            <div className="text-gray-300 text-xs mt-1">
                {quota.guestId && 'Создайте аккаунт, чтобы получать 3 бесплатных скана каждый день!'}
                {quota.userId && !quota.aiAnalysisAvailable && 'Оформите подписку Pomelo Plus, чтобы получить доступ к ИИ анализу и неограниченному количеству сканов'}
                {quota.userId && quota.aiAnalysisAvailable && 'Доступ к ИИ анализу и неограниченному количеству сканов'}
            </div>

            <GreenButton className="my-4 w-full">
                Оформить подписку
            </GreenButton>

            <h2 className="block text-xs text-gray-300">Текущий тариф:</h2>
            <ul className="flex flex-col gap-2 mt-2 text-sm">
                <li>+ 3 бесплатных скана каждый день</li>
                <li>+ Детальный анализ состава</li>
                <li>+ Поиск аллергенов</li>
            </ul>
        </div>
    );
});

export const QuotaBalance: FC = () => {
    const { data, isLoading } = useQuota();

    if (isLoading || !data) return <QuotaBalanceSkeleton/>

    return (
        <Popover placement="bottom" size="lg">
            <PopoverTrigger>
                <div className={twJoin(
                    "px-3 py-1 h-7.5 rounded-full bg-black/40 backdrop-blur-sm text-sm w-max",
                    data.quota.balance === 0 ? "text-accent-coral" : "text-white"
                )}>
                    Проверок осталось: {data.quota.balance}
                </div>
            </PopoverTrigger>
            <PopoverContent className="w-xs mt-4 bg-black/40 backdrop-blur-sm text-white rounded-2xl">
                <Tariff quota={data.quota}/>
            </PopoverContent>
        </Popover>
    );

}