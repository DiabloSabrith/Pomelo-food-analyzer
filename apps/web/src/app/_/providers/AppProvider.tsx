'use client';

import { ScannerButtonProvider } from "@/features/scan-button";
import { queryClient } from "@/shared/api/query-client";
import { ComposeChildren } from "@/shared/lib/react";
import { YandexMetrikaProvider } from "@/shared/yandex-metrika";
import { HeroUIProvider } from "@heroui/system";
import { QueryClientProvider } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { FC, ReactNode } from "react";

export const AppProvider: FC<{ children?: ReactNode }> = ({
    children
}) => {
    const router = useRouter();

    return (
        <>
            <ComposeChildren>
                <YandexMetrikaProvider />
                {/*<YandexMetrikaLoader />*/}

                <HeroUIProvider navigate={router.push} children={<></>}/>
                <QueryClientProvider client={queryClient}/>
                <ScannerButtonProvider />
                {children}
            </ComposeChildren>
        </>
    );
}