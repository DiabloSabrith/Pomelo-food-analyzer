'use client';

import { AnalysisLoader, AnalysisLoaderDepsContext } from "@/features/analysis-loader";
import {
    CameraRefType,
    CapturePhoto,
    PhotoPreview,
    PhotoScannerDepsContext,
    RetakePhoto
} from "@/features/photo-scanner";
import { SelectPhotoFromGallery } from "@/features/photo-scanner/ui/SelectPhotoFromGallery";
import { useScannerButtonContext } from "@/features/scan-button/context/ScannerButtonContext";
import { ScanResult, ScanResultDepsContext } from "@/features/scan-result";
import { ComposeChildren } from "@/shared/lib/react";
import { Button } from "@heroui/button";
import { observer } from "mobx-react-lite";
import React, { FC, useEffect, useRef } from 'react';
import { FaSquarePen } from "react-icons/fa6";
import { twJoin } from "tailwind-merge";
import { scannerStore } from '../model/scanner-store';

export const Scanner: FC = observer(() => {
    const {registerClickHandler: registerScannerButtonClickHandler} = useScannerButtonContext();
    const {photo} = scannerStore;

    console.log(scannerStore.scanningStatus, scannerStore.error)

    const cameraRef = useRef<CameraRefType>(null);

    const handleScannerButtonClick = async () => {
        // Take a photo using camera
        if (!photo && cameraRef.current) {
            cameraRef.current.capture();
        }

        // Create new scan
        if (photo) {
            scannerStore.createScan();
        }
    }


    useEffect(() => {
        registerScannerButtonClickHandler(handleScannerButtonClick);
        return () => registerScannerButtonClickHandler(() => null);
    }, [handleScannerButtonClick, registerScannerButtonClickHandler]);

    useEffect(() => {
        return () => scannerStore.dispose();
    }, []);

    return (
        <ComposeChildren>
            <PhotoScannerDepsContext.Provider value={{
                photo: scannerStore.photo,
                setPhoto: (photo: File | null) => {
                    scannerStore.setPhoto(photo)
                },
                retakePhoto: () => {
                    scannerStore.reset();
                }
            }}/>

            <AnalysisLoaderDepsContext.Provider value={{
                scanningStatus: scannerStore.scanningStatus,
                error: scannerStore.error
            }}/>

            <ScanResultDepsContext.Provider value={{
                scanResult: scannerStore.scanResult,
                isScanResultOpen: scannerStore.isScanResultOpen,
                close: () => scannerStore.closeScanResult()
            }}/>

            <div className="h-screen w-screen relative">

                <CapturePhoto cameraRef={cameraRef}/>

                <PhotoPreview />

                <AnalysisLoader />

                <ScanResult />

                {/* Buttons */}
                <div className="fixed left-0 right-0 w-full bottom-28 flex justify-evenly z-10 pointer-events-none">
                    <SelectPhotoFromGallery/>

                    <div className="size-20"></div>

                    {scannerStore.photo
                        ? <RetakePhoto />
                        : <Button
                            isIconOnly
                            aria-label="Toggle flash"
                            className={twJoin(
                                "size-20 bg-white shadow-xl text-lime-600 rounded-4xl pointer-events-auto",
                            )}
                            type="button"
                        >
                            <FaSquarePen className="size-12"/>
                        </Button>
                    }
                </div>
            </div>
        </ComposeChildren>
    );
});