'use client';

import { AnalysisLoader } from "@/features/analysis-loader";
import { ManualScanner, ManualScannerDepsContext } from "@/features/manual-scanner";
import { ClearComposition } from "@/features/manual-scanner/ui/ClearComposition";
import { PhotoScanner, PhotoScannerDepsContext, RetakePhoto } from "@/features/photo-scanner";
import { SelectPhotoFromGallery } from "@/features/photo-scanner/ui/SelectPhotoFromGallery";
import { useScannerButtonContext } from "@/features/scan-button/context/ScannerButtonContext";
import { ScanResult } from "@/features/scan-result";
import { ScannerMode, ScannerModeSwitch } from "@/features/scanner-mode-switch";
import { ComposeChildren } from "@/shared/lib/react";
import { BgBlur } from "@/shared/ui/BgBlur";
import { ErrorCard } from "@/shared/ui/Error/ErrorCard";
import { Button } from "@heroui/button";
import { observer } from "mobx-react-lite";
import React, { FC, useState } from 'react';
import { scannerStore } from '../model/scanner-store';

export const Scanner: FC = observer(() => {
    const {
              registerClickHandler: registerScannerButtonClickHandler,
              setButtonType       : setScannerButtonType
          } = useScannerButtonContext();

    const [scannerMode, setScannerMode] = useState<ScannerMode>('photo');
    const defaultScannerButtonType = scannerMode == 'photo' ? 'capture-photo' : 'enter-text';

    return (
        <ComposeChildren>
            <PhotoScannerDepsContext.Provider
                value={{
                    photo      : scannerStore.photo,
                    setPhoto   : (photo: File | null) => {
                        scannerStore.setPhoto(photo);
                        setScannerButtonType(photo ? 'scan-photo' : 'capture-photo');
                    },
                    retakePhoto: () => {
                        setScannerButtonType('capture-photo');
                        scannerStore.reset();
                    },

                    setScannerButtonType,
                    registerHandler: registerScannerButtonClickHandler,

                    scanningStatus: scannerStore.scanningStatus,
                    createScan    : () => scannerStore.createPhotoScan()
                }}
            />

            <ManualScannerDepsContext.Provider
                value={{
                    composition     : scannerStore.composition,
                    setComposition  : (text: string) => {
                        scannerStore.setComposition(text);
                    },
                    clearComposition: () => {
                        setScannerButtonType('enter-text');
                        scannerStore.reset();
                    },

                    setScannerButtonType,
                    registerHandler: registerScannerButtonClickHandler,

                    scanningStatus: scannerStore.scanningStatus,
                    createScan    : () => scannerStore.createManualScan()
                }}
            />

            <div className="h-screen w-screen relative">

                {scannerMode == 'photo' && <PhotoScanner/>}
                {scannerMode == 'manual' && <ManualScanner/>}

                {scannerStore.error && (
                    <BgBlur className="flex-col">
                        <ErrorCard
                            title="Что-то пошло не так"
                            message={scannerStore.error}
                        />

                        <Button
                            className="mt-4 rounded-2xl bg-accent-green text-white shadow-sm"
                            onPress={() => {
                                setScannerButtonType(defaultScannerButtonType);
                                scannerStore.reset();
                            }}
                        >
                            Вернуться назад
                        </Button>
                    </BgBlur>
                )}

                <AnalysisLoader
                    scanningStatus={scannerStore.scanningStatus}
                />

                <ScanResult
                    scan={scannerStore.scanResult}
                    isScanResultOpen={scannerStore.isScanResultOpen}
                    close={() => {
                        scannerStore.closeScanResult();
                        setScannerButtonType(defaultScannerButtonType);
                    }}
                />

                {/* Buttons */}
                <div className="fixed left-4 right-4 bottom-25 flex justify-around z-10 pointer-events-none">
                    <SelectPhotoFromGallery/>

                    <div className="w-16"/>

                    {(scannerStore.photo || scannerStore.composition)
                        ? <>
                            {scannerMode == 'photo' && <RetakePhoto />}
                            {scannerMode == 'manual' && <ClearComposition />}
                        </>
                        : <ScannerModeSwitch
                            scannerMode={scannerMode}
                            setScannerMode={setScannerMode}
                        />
                    }
                </div>
            </div>
        </ComposeChildren>
    );
});