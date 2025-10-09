'use client';

import { createStrictContext, SetState, useStrictContext } from "@/shared/lib/react";
import React, { useRef, useState } from 'react';

export type ScannerButtonType =
    'capture-photo' | 'scan-photo' |
    'enter-text' | 'scan-text' |
    'loading' | 'cancel' | 'disabled';

export type ScannerButtonContextType = {
    buttonType: ScannerButtonType,
    setButtonType: SetState<ScannerButtonType>
    handleClick: () => void;
    registerClickHandler: (fn: () => void) => void;
};

export const ScannerButtonDepsContext = createStrictContext<ScannerButtonContextType>();

export const useScannerButtonDeps = () => {
    return useStrictContext(ScannerButtonDepsContext);
};

/**
 * Provides handleClick and registerClickHandler functions.
 * registerClickHandler is used to set function
 * that will be called when handleClick is called (click on ScanButton).
 * So, we can use this button to run actions in any feature.
 *
 * @param children
 * @constructor
 */
export const ScannerButtonProvider: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
    const [buttonType, setButtonType] = useState<ScannerButtonType>('capture-photo');
    const onClickRef = useRef<() => void>(
        () => {}
    );

    const registerClickHandler = (fn: () => void) => {
        onClickRef.current = fn;
    };

    const handleClick = () => {
        onClickRef.current?.();
    };

    return (
        <ScannerButtonDepsContext.Provider value={{
            buttonType,
            setButtonType,
            handleClick,
            registerClickHandler,
        }}>
            {children}
        </ScannerButtonDepsContext.Provider>
    );
};
