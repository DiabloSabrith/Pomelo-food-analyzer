import { ClientProviders } from "@/app/_/providers/ClientProviders";
import { ServerProviders } from "@/app/_/providers/ServerProviders";
import { ComposeChildren } from "@/shared/lib/react";
import { FC, ReactNode } from "react";

export const AppProvider: FC<{ children?: ReactNode }> = ({
    children
}) => {

    return (
        <>
            <ComposeChildren>
                <ServerProviders />
                <ClientProviders />
                {children}
            </ComposeChildren>
        </>
    );
}