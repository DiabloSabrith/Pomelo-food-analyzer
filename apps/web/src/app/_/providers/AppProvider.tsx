'use client';

import { ComposeChildren } from "@/shared/lib/react";
import { useRouter } from "next/navigation";
import { FC, ReactNode } from "react";
import {HeroUIProvider} from "@heroui/system";

export const AppProvider: FC<{ children?: ReactNode }> = ({
    children
}) => {
    const router = useRouter();

    return (
        <ComposeChildren>
            <HeroUIProvider navigate={router.push} children={<></>}/>
            {children}
        </ComposeChildren>
    );
}