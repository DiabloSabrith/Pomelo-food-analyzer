'use client';

import { ScanButtonContext } from "@/features/scan-button/context/ScanButtonContext";
import React, { useRef } from 'react';

/**
 * Provides handleClick and registerClickHandler functions.
 * registerClickHandler is used to set function
 * that will be called when handleClick is called (click on ScanButton).
 * So, we can use this button to run actions in any feature.
 *
 * @param children
 * @constructor
 */
export const ScanButtonProvider: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
    const onClickRef = useRef<() => void>(() => {});

    const registerClickHandler = (fn: () => void) => {
        onClickRef.current = fn;
    };

    const handleClick = () => {
        onClickRef.current?.();
    };

    return (
        <ScanButtonContext.Provider value={{
            handleClick,
            registerClickHandler,
        }}>
            {children}
        </ScanButtonContext.Provider>
    );
};
