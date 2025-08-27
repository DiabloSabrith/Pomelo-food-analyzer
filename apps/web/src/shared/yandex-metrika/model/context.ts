'use client';

import { createStrictContext } from "@/shared/lib/react";
import { YandexMetrikaAction } from "@/shared/yandex-metrika/model/types";

type IYandexMetrikaContext = {
    // Undefined if metrika is not loaded yet
    ym: (action: YandexMetrikaAction, ...args: any[]) => void;
}

export const YandexMetrikaContext = createStrictContext<IYandexMetrikaContext>();
