'use client';

import { FC } from 'react';
import {ComposeChildren} from "@/shared/lib/react";
import {scannerStore} from '../model/scanner-store';
import {PhotoScanner, PhotoScannerDepsContext} from "@/features/photo-scanner";
import {observer} from "mobx-react-lite";

export const Scanner: FC = observer(() => {
    const store = scannerStore;

    return (
        <ComposeChildren>
            <PhotoScannerDepsContext.Provider value={scannerStore} />

            <div className="flex flex-col gap-4">
                <h1 className="text-2xl font-bold">Scanner</h1>
                <p>Scanner page content goes here.</p>
            </div>

            <PhotoScanner />
        </ComposeChildren>
    );
});