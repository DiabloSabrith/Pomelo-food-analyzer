'use client';

import { ScannerButtonProvider } from "@/features/scan-button";
import { ComposeChildren } from "@/shared/lib/react";
import { HeroUIProvider } from "@heroui/system";
import { useRouter } from "next/navigation";
import { FC, ReactNode } from "react";

export const AppProvider: FC<{ children?: ReactNode }> = ({
    children
}) => {
    const router = useRouter();

    return (
        <ComposeChildren>
            <HeroUIProvider navigate={router.push} children={<></>}/>
            <ScannerButtonProvider />
            {children}
        </ComposeChildren>
    );
}