'use client';

import { ScanningStatues } from "@/entities/scan";
import { AnalysisLoader } from "@/features/analysis-loader";
import {
    CameraRefType,
    CapturePhoto,
    PhotoPreview,
    PhotoScannerDepsContext,
    RetakePhoto
} from "@/features/photo-scanner";
import { SelectPhotoFromGallery } from "@/features/photo-scanner/ui/SelectPhotoFromGallery";
import { useScannerButtonContext } from "@/features/scan-button/context/ScannerButtonContext";
import { ScanResult } from "@/features/scan-result";
import { ComposeChildren } from "@/shared/lib/react";
import { BgBlur } from "@/shared/ui/BgBlur";
import { SquareButton } from "@/shared/ui/buttons/SquareButton";
import { ErrorCard } from "@/shared/ui/Error/ErrorCard";
import { Button } from "@heroui/button";
import { observer } from "mobx-react-lite";
import React, { FC, useEffect, useRef } from 'react';
import { FaPen } from "react-icons/fa6";
import { scannerStore } from '../model/scanner-store';

export const Scanner: FC = observer(() => {
    const {
              registerClickHandler: registerScannerButtonClickHandler,
              setButtonType       : setScannerButtonType
          } = useScannerButtonContext();
    const { photo } = scannerStore;

    const cameraRef = useRef<CameraRefType>(null);

    const handleScannerButtonClick = async () => {
        // Take a photo using camera
        if (!photo && cameraRef.current) {
            cameraRef.current.capture();
        }

        // Create new scan
        if (photo && scannerStore.scanningStatus === ScanningStatues.INITIAL) {
            scannerStore.createScan();
            setScannerButtonType('loading');
        }
    }

    useEffect(() => {
        registerScannerButtonClickHandler(handleScannerButtonClick);
        return () => registerScannerButtonClickHandler(() => null);
    }, [handleScannerButtonClick, registerScannerButtonClickHandler]);

    useEffect(() => {
        setScannerButtonType('capture');
        return () => {
            scannerStore.dispose();
        }
    }, []);

    return (
        <ComposeChildren>
            <PhotoScannerDepsContext.Provider value={{
                photo      : scannerStore.photo,
                setPhoto   : (photo: File | null) => {
                    scannerStore.setPhoto(photo);
                    setScannerButtonType(photo ? 'scan' : 'capture');
                },
                retakePhoto: () => {
                    setScannerButtonType('capture');
                    scannerStore.reset();
                },
                // onError
            }}/>

            <div className="h-screen w-screen relative">

                <CapturePhoto cameraRef={cameraRef}/>

                <PhotoPreview />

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
                        : <SquareButton
                            ariaLabel="Ручной ввод состава"
                            disabled
                        >
                            <FaPen className="size-7"/>
                        </SquareButton>
                    }
                </div>
            </div>
        </ComposeChildren>
    );
});