'use client';

import { useQuota } from "@/entities/quota";
import { Popover, PopoverContent, PopoverTrigger, Skeleton } from "@heroui/react";
import React, { FC } from 'react';
import { twJoin } from "tailwind-merge";
import { Tariff } from "./tariffs";

export const QuotaBalance: FC = () => {
    const { data, isLoading } = useQuota();
    
    return (
        <Popover placement="bottom" size="lg" isTriggerDisabled={!data} offset={20}>
            <PopoverTrigger>
                <div className="cursor-pointer">
                    {data && <div className={twJoin(
                        "px-3 py-1 h-7.5 rounded-full bg-black/40 backdrop-blur-sm text-sm w-max",
                        data.quota.balance === 0 ? "text-accent-coral" : "text-white"
                    )}>
                        Сканов осталось: {data.quota.balance}
                    </div>}

                    {isLoading && <Skeleton className="h-7 w-40 rounded-full bg-black/50"/>}
                </div>
            </PopoverTrigger>
            <PopoverContent className="w-xs bg-black/50 starting:backdrop-blur-none delay-200 duration-500 tarnsition-all backdrop-blur-sm text-white rounded-2xl">
                {data
                    ? <Tariff quota={data.quota}/>
                    : <p className="text-accent-coral text-cetner">
                        Не удалось загрузить данные. <br/>
                        Попробуйте перезагрузить страницу
                    </p>
                }
            </PopoverContent>
        </Popover>
    );

}