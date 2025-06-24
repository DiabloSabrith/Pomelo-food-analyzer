'use client';

import { ScanningStatues } from "@/entities/scan";
import { AnalysisLoader } from "@/features/analysis-loader";
import {
    CameraRefType,
    PhotoScanner,
    PhotoScannerDepsContext,
    RetakePhoto
} from "@/features/photo-scanner";
import { SelectPhotoFromGallery } from "@/features/photo-scanner/ui/SelectPhotoFromGallery";
import { useScannerButtonContext } from "@/features/scan-button/context/ScannerButtonContext";
import { ScanResult } from "@/features/scan-result";
import { ScannerMode, ScannerModeSwitch } from "@/features/scanner-mode-switch";
import { ComposeChildren } from "@/shared/lib/react";
import { BgBlur } from "@/shared/ui/BgBlur";
import { SquareButton } from "@/shared/ui/buttons/SquareButton";
import { ErrorCard } from "@/shared/ui/Error/ErrorCard";
import { Button } from "@heroui/button";
import { observer } from "mobx-react-lite";
import React, { FC, useEffect, useRef, useState } from 'react';
import { scannerStore } from '../model/scanner-store';

export const Scanner: FC = observer(() => {
    const {
              registerClickHandler: registerScannerButtonClickHandler,
              setButtonType       : setScannerButtonType
          } = useScannerButtonContext();

    const [scannerMode, setScannerMode] = useState<ScannerMode>('photo');

    return (
        <ComposeChildren>
            <PhotoScannerDepsContext.Provider
                value={{
                    photo      : scannerStore.photo,
                    setPhoto   : (photo: File | null) => {
                        scannerStore.setPhoto(photo);
                        setScannerButtonType(photo ? 'scan' : 'capture');
                    },
                    retakePhoto: () => {
                        setScannerButtonType('capture');
                        scannerStore.reset();
                    },
                }}
            />

            <div className="h-screen w-screen relative">

                {scannerMode == 'photo' && <PhotoScanner />}
                {scannerMode == 'manual' && <div>manual</div>}

                {scannerStore.error && (
                    <BgBlur className="flex-col">
                        <ErrorCard
                            title="Что-то пошло не так"
                            message={scannerStore.error}
                        />

                        <Button
                            className="mt-4 rounded-2xl bg-accent-green text-white shadow-sm"
                            onPress={() => {
                                setScannerButtonType('capture');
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
                        setScannerButtonType('capture');
                    }}
                />

                {/* Buttons */}
                <div className="fixed left-4 right-4 bottom-25 flex justify-around z-10 pointer-events-none">
                    <SelectPhotoFromGallery />

                    <div className="w-16"/>

                    {scannerStore.photo
                        ? <RetakePhoto/>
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