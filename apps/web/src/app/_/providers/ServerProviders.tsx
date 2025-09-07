import { AuthProvider } from "@/entities/auth";
import { ScannerButtonProvider } from "@/features/scan-button";
import { ComposeChildren } from "@/shared/lib/react";
import { YandexMetrikaProvider } from "@/shared/yandex-metrika";
import { FC, PropsWithChildren } from "react";

export const ServerProviders: FC<PropsWithChildren> = ({
    children
}) => {
    return (
        <ComposeChildren>
            <YandexMetrikaProvider />
            <AuthProvider />
            <ScannerButtonProvider />
            {children}
        </ComposeChildren>
    );
}