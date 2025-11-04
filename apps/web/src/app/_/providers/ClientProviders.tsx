'use client'
import { QuotaLoader } from "@/features/quota";
import { queryClient } from "@/shared/api/query-client";
import { ComposeChildren } from "@/shared/lib/react";
import { HeroUIProvider } from "@heroui/system";
import { QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { useRouter } from "next/navigation";
import { FC, PropsWithChildren } from "react";

export const ClientProviders: FC<PropsWithChildren> = ({
    children
}) => {
    const router = useRouter();

    return (
        <>
            <ComposeChildren>
                <QueryClientProvider client={queryClient}/>
                <HeroUIProvider navigate={router.push} children={<></>}/>
                <QuotaLoader />
                <>
                    {children}

                    {/* Uncomment if you need */}
                    {/*<ReactQueryDevtools initialIsOpen={false} />*/}
                </>
            </ComposeChildren>
        </>
    );
}