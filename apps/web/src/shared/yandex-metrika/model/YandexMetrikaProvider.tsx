'use client';

import { yandexMetrikaConfig } from "@/shared/yandex-metrika/config";
import { YandexMetrikaNavigationListener } from "@/shared/yandex-metrika/ui";
import React, { FC, PropsWithChildren, Suspense, useMemo } from 'react';
import { YandexMetrikaContext } from './context';

export const YandexMetrikaProvider: FC<PropsWithChildren> = ({ children }) => {
    const contextValue = useMemo(() => {
        // Automatically pass yandex matrika id.
        const ymWrapper = (action: string, ...args: any[]) => {
            if (typeof window !== 'undefined' && typeof window.ym === 'function') {
                window.ym(yandexMetrikaConfig.id, action, ...args);
            }
        };
        return { ym: ymWrapper };
    }, []);

    return (
        <YandexMetrikaContext.Provider value={contextValue}>
            <Suspense>
                <YandexMetrikaNavigationListener />
            </Suspense>

            {children}
        </YandexMetrikaContext.Provider>
    );
};