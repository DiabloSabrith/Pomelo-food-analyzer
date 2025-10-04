'use client';

import { useQuota } from "@/entities/quota";
import { QuotaBalanceSkeleton } from "@/features/quota/ui/quota-balance/QuotaBalanceSkeleton";
import { Dropdown, Popover, PopoverContent, PopoverTrigger } from "@heroui/react";
import { FC } from 'react';
import { twJoin } from "tailwind-merge";

export const QuotaBalance: FC = () => {
    const { data, isLoading } = useQuota();

    if (isLoading || !data) return <QuotaBalanceSkeleton/>

    return (
        <Popover placement="bottom" size="lg">
            <PopoverTrigger>
                <div className={twJoin(
                    "px-3 py-1 rounded-full bg-black/40 backdrop-blur-sm  text-sm w-max",
                    data.quota.balance === 0 ? "text-accent-coral" : "text-white"
                )}>
                    Осталось проверок {data.quota.balance}
                </div>
            </PopoverTrigger>
            <PopoverContent>
                <div className="px-1 py-2">
                    <div className="text-large font-bold">Ваш тариф</div>
                    <div className="text-medium">Сканов в день: {data.quota.dailyRefill}</div>
                    <div className="text-medium">ИИ Анализ: {data.quota.aiAnalysisAvailable ? 'доступен' : 'недоступен'}</div>
                </div>
            </PopoverContent>
        </Popover>
    );

}