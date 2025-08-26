'use client';

import { YandexMetrikaFunction } from "@/shared/yandex-metrika/model/types";
import { YandexMetrikaLoader } from "@/shared/yandex-metrika/ui";
import React, { FC, PropsWithChildren, Suspense, useCallback, useMemo, useState } from 'react';
import { YandexMetrikaContext } from './context';

export const YandexMetricaProvider: FC<PropsWithChildren> = ({ children }) => {
    const [ym, setYm] = useState<YandexMetrikaFunction | undefined>(undefined);

    const handleLoad = useCallback((ymInstance: YandexMetrikaFunction) => {
        setYm(() => ymInstance);
    }, []);

    const contextValue = useMemo(() => ({
        ym,
    }), [ym]);

    return (
        <YandexMetrikaContext.Provider value={contextValue}>
            <Suspense>
                <YandexMetrikaLoader onLoad={handleLoad} />
            </Suspense>

            {children}
        </YandexMetrikaContext.Provider>
    );
};
