'use client';

import { AnalysisLoader } from "@/features/analysis-loader";
import { ManualScanner, ManualScannerDepsContext } from "@/features/manual-scanner";
import { ClearComposition } from "@/features/manual-scanner/ui/ClearComposition";
import { PhotoScanner, PhotoScannerDepsContext, RetakePhoto } from "@/features/photo-scanner";
import { SelectPhotoFromGallery } from "@/features/photo-scanner/ui/SelectPhotoFromGallery";
import { InsufficientQuota } from "@/features/quota/ui/quota-balance/InsufficientQuota";
import { useScannerButtonContext } from "@/features/scan-button/context/ScannerButtonContext";
import { ScanResult } from "@/features/scan-result";
import { ScannerMode, ScannerModeSwitch } from "@/features/scanner-mode-switch";
import { ScanError } from "@/pages/scanner/ui/ScanError";
import { ComposeChildren } from "@/shared/lib/react";
import { useReachGoalCallback } from "@/shared/yandex-metrika/lib";
import { observer } from "mobx-react-lite";
import React, { FC, useEffect, useState } from 'react';
import { scannerStore } from '../model/scanner-store';

export const Scanner: FC = observer(() => {
    const reachGoal = useReachGoalCallback();
    const {
              registerClickHandler: registerScannerButtonClickHandler,
              setButtonType       : setScannerButtonType
          } = useScannerButtonContext();

    const [scannerMode, setScannerMode] = useState<ScannerMode>('photo');
    const defaultScannerButtonType = scannerMode == 'photo' ? 'capture-photo' : 'enter-text';

    // Reach goal when we've got a scan result.
    useEffect(() => {
        if(scannerStore.isScanResultOpen) reachGoal('analysis-success');
    }, [reachGoal, scannerStore.isScanResultOpen]);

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
                    createScan    : () => {
                        scannerStore.createPhotoScan();
                        reachGoal('send-photo-for-analysis');
                    }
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
                    createScan    : () => {
                        scannerStore.createManualScan();
                        reachGoal('send-composition-text-for-analysis');
                    }
                }}
            />

            <div className="size-full relative">
                {scannerMode == 'photo' && <PhotoScanner/>}

                {scannerMode == 'manual' && <ManualScanner/>}

                {/* TODO: Надо бы отрефакторить */}
                {scannerStore.error && <ScanError
                    title={scannerStore.error.title}
                    message={scannerStore.error.message}
                    buttonText={scannerStore.error.buttonText || 'Вернуться назад'}
                    onPress={scannerStore.error.onPress ?? (() => {
                        setScannerButtonType(defaultScannerButtonType);
                        scannerStore.reset();
                    })}
                    href={scannerStore.error.href}
                />}

                <AnalysisLoader
                    scanningStatus={scannerStore.scanningStatus}
                />

                <InsufficientQuota />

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
                            {scannerMode == 'photo' && <RetakePhoto/>}
                            {scannerMode == 'manual' && <ClearComposition/>}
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