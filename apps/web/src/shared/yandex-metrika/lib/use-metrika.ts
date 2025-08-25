'use client';

import { useStrictContext } from "@/shared/lib/react";
import { YandexMetrikaContext } from '../model/context';


export const useMetrika = () => {
    const { ym } = useStrictContext(YandexMetrikaContext);

    return ym;
};
