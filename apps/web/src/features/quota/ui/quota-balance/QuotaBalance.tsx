'use client';

import { useQuota } from "@/entities/quota";
import { Popover, PopoverContent, PopoverTrigger } from "@heroui/popover";
import { Skeleton } from "@heroui/skeleton";
import React, { FC } from 'react';
import { IoInfinite } from "react-icons/io5";
import { twJoin } from "tailwind-merge";
import { Tariff } from "./tariffs";

export const QuotaBalance: FC = () => {
    const { data: quota, isLoading } = useQuota();

    return (
        <Popover placement="bottom" size="lg" isTriggerDisabled={!quota} offset={20}>
            <PopoverTrigger>
                <div className="cursor-pointer">
                    {quota && <div className={twJoin(
                        "px-3 py-1 h-7.5 rounded-full bg-black/40 backdrop-blur-sm text-sm w-max",
                        "flex items-start gap-1.5",
                        quota.balance === 0 ? "text-primary-coral" : "text-white"
                    )}>
                        <span>Сканов осталось:</span>
                        {
                            quota.balance > 50
                                ? <IoInfinite size={20}/>
                                : <span>{quota.balance}</span>
                        }
                    </div>}

                    {isLoading && <Skeleton className="h-7 w-40 rounded-full bg-black/50"/>}
                </div>
            </PopoverTrigger>
            <PopoverContent
                className="w-xs bg-black/50 starting:backdrop-blur-none delay-200 duration-500 transition-all backdrop-blur-sm text-white rounded-2xl"
            >
                {quota
                    ? <Tariff quota={quota}/>
                    : <p className="text-primary-coral text-center">
                        Не удалось загрузить данные. <br/>
                        Попробуйте перезагрузить страницу
                    </p>
                }
            </PopoverContent>
        </Popover>
    );

}