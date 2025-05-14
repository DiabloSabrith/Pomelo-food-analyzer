'use client';

import { PhotoScanner, PhotoScannerDepsContext } from "@/features/photo-scanner";
import { useScannerButtonContext } from "@/features/scan-button/context/ScannerButtonContext";
import { ComposeChildren } from "@/shared/lib/react";
import { observer } from "mobx-react-lite";
import { FC } from 'react';
import { scannerStore } from '../model/scanner-store';

export const Scanner: FC = observer(() => {
    const store = scannerStore;
    const {registerClickHandler} = useScannerButtonContext();

    return (
        <ComposeChildren>
            <PhotoScannerDepsContext.Provider value={{
                ...scannerStore,
                registerScannerButtonClickHandler: registerClickHandler
            }} />

            <div className="h-screen w-screen relative">
                <PhotoScanner />
            </div>
        </ComposeChildren>
    );
});