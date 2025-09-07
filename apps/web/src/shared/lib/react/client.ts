'use client';
// TODO Разбить на файлы

import { Context, createContext, startTransition, useContext, useEffect, useState, } from "react";

/**
 * A hook that returns the value of a context. If the value is null, it throws an error.
 * @param context
 */
export function useStrictContext<T>(context: Context<T | null>) {
    const value = useContext(context);
    if (value === null) throw new Error("Strict context: context value not passed");
    return value as T;
}

export function createStrictContext<T>() {
    return createContext<T | null>(null);
}

export type SetState<T> =  React.Dispatch<React.SetStateAction<T>>

type Fn<T extends any[], R> = (...args: T) => R;

export function useAppearanceDelay(
    show?: boolean,
    options = {} as {
        defaultValue?: boolean;
        appearanceDelay?: number;
        minDisplay?: number;
    },
) {
    const {
              minDisplay      = 500,
              defaultValue    = false,
              appearanceDelay = 500,
          } = options;

    const [delayedShow, setDelayedShow] = useState(defaultValue);

    useEffect(() => {
        if (show) {
            const timer = setTimeout(() => {
                startTransition(() => setDelayedShow(true));
            }, appearanceDelay);

            return () => clearTimeout(timer);
        } else {
            const timer = setTimeout(() => {
                startTransition(() => setDelayedShow(false));
            }, minDisplay);

            return () => clearTimeout(timer);
        }
    }, [appearanceDelay, show, minDisplay]);

    return delayedShow;
}