'use client'

import { useMetrika } from "@/shared/yandex-metrika/lib/use-metrika";
import { usePathname, useSearchParams } from "next/navigation";
import { FC, useEffect } from 'react';

export const YandexMetrikaNavigationListener: FC = () => {
    const ym = useMetrika()

    // Watch url and send navigation events to metrica
    const pathname = usePathname();
    const searchParams = useSearchParams();
    useEffect(() => {
        const url = `${pathname}?${searchParams}`;
        ym('hit', url);
    }, [pathname, searchParams]);

    return null;
}