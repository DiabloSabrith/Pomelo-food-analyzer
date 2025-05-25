'use client';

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
import { Button } from "@heroui/button";
import { observer } from "mobx-react-lite";
import React, { FC, useEffect, useRef } from 'react';
import {FaPen, FaSquarePen} from "react-icons/fa6";
import { twJoin } from "tailwind-merge";
import { scannerStore } from '../model/scanner-store';
import {SquareButton} from "@/shared/ui/buttons/SquareButton";
import {ScanStatusChanged} from "@app/contracts";
import Statuses = ScanStatusChanged.Statuses;
import {ScanningStatues} from "@/entities/scan";

export const Scanner: FC = observer(() => {
    const {
        registerClickHandler: registerScannerButtonClickHandler,
        setButtonType: setScannerButtonType
    } = useScannerButtonContext();
    const {photo} = scannerStore;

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
                photo: scannerStore.photo,
                setPhoto: (photo: File | null) => {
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

                <AnalysisLoader
                    scanningStatus={scannerStore.scanningStatus}
                    error={scannerStore.error}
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
                    <SelectPhotoFromGallery/>

                    <div className="w-16"/>

                    {scannerStore.photo
                        ? <RetakePhoto />
                        : <SquareButton
                            ariaLabel="Ручной ввод состава"
                        >
                            <FaPen className="size-7"/>
                        </SquareButton>
                    }
                </div>
            </div>
        </ComposeChildren>
    );
});