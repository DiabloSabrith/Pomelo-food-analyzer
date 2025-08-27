'use client';

import { YandexMetrikaFunction } from "@/shared/yandex-metrika/model/types";
import React, { FC, PropsWithChildren, useCallback, useMemo, useState } from 'react';
import { YandexMetrikaContext } from './context';

const YandexMetricaProvider: FC<PropsWithChildren> = ({ children }) => {
    const [ym, setYm] = useState<YandexMetrikaFunction | undefined>(undefined);

    const handleLoad = useCallback((ymInstance: YandexMetrikaFunction) => {
        setYm(() => ymInstance);
    }, []);

    const contextValue = useMemo(() => ({
        ym,
    }), [ym]);

    console.log(window.ym)

    return (
        <YandexMetrikaContext.Provider value={contextValue}>
            {children}
        </YandexMetrikaContext.Provider>
    );
};
