'use client';

import { createStrictContext } from "@/shared/lib/react";
import { YandexMetrikaFunction } from "@/shared/yandex-metrika/model/types";

type IYandexMetrikaContext = {
    // Undefined if metrika is not loaded yet
    ym?: YandexMetrikaFunction;
}

export const YandexMetrikaContext = createStrictContext<IYandexMetrikaContext>();
