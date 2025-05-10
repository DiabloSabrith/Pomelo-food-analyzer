'use client';

import { ComposeChildren } from "@/shared/lib/react";
import { HeroUIProvider } from "@heroui/system";
import { FC, ReactNode } from "react";

export const AppProvider: FC<{ children?: ReactNode }> = ({
    children
}) => {
    return (
        <ComposeChildren>
            <HeroUIProvider />
            {children}
        </ComposeChildren>
    );
}