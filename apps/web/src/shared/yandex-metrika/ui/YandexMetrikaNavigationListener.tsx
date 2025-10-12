'use client'

import { useReachGoalCallback } from "@/shared/yandex-metrika/lib";
import { useMetrika } from "@/shared/yandex-metrika/lib/use-metrika";
import { usePathname, useSearchParams } from "next/navigation";
import { FC, useEffect } from 'react';

export const YandexMetrikaNavigationListener: FC = () => {
    const ym = useMetrika()
    const reachGoal = useReachGoalCallback();

    // Watch url and send navigation events to metrika
    const pathname = usePathname();
    const searchParams = useSearchParams();
    useEffect(() => {
        const url = `${pathname}?${searchParams}`;
        ym('hit', url);
    }, [pathname, searchParams]);

    // Send session-start event
    useEffect(() => {
        reachGoal('session-start');
    }, []);

    return null;
}