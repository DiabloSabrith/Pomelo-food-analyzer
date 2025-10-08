'use client';

import { useQuota } from "@/entities/quota";
import { QuotaBalanceSkeleton } from "@/features/quota/ui/quota-balance/QuotaBalanceSkeleton";
import { Popover, PopoverContent, PopoverTrigger } from "@heroui/react";
import { FC } from 'react';
import { twJoin } from "tailwind-merge";
import { Tariff } from "./tariffs";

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
                    Сканов осталось: {data.quota.balance}
                </div>
            </PopoverTrigger>
            <PopoverContent className="w-xs mt-4 bg-black/50 backdrop-blur-sm text-white rounded-2xl">
                <Tariff quota={data.quota}/>
            </PopoverContent>
        </Popover>
    );

}