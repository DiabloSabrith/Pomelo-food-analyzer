'use client';

import {PhotoScanner, PhotoScannerDepsContext} from "@/features/photo-scanner";
import {useScannerButtonContext} from "@/features/scan-button/context/ScannerButtonContext";
import {ComposeChildren} from "@/shared/lib/react";
import {observer} from "mobx-react-lite";
import React, {FC, useEffect} from 'react';
import {scannerStore} from '../model/scanner-store';
import {ImagePicker} from "@/features/photo-scanner/ui/ImagePicker";
import {FaSquarePen} from "react-icons/fa6";
import {Button} from "@heroui/button";
import {twJoin} from "tailwind-merge";
import {RetakePhoto} from "@/features/photo-scanner/ui/RetakePhoto";
import {AnalysisLoader, AnalysisLoaderDepsContext} from "@/features/analysis-loader";
import {ScanResult, ScanResultDepsContext} from "@/features/scan-result";

export const Scanner: FC = observer(() => {
    const {registerClickHandler} = useScannerButtonContext();

    useEffect(() => {
        return () => scannerStore.dispose();
    }, []);

    return (
        <ComposeChildren>
            <PhotoScannerDepsContext.Provider value={{
                registerScannerButtonClickHandler: registerClickHandler,
                photo: scannerStore.photo,
                setPhoto: (photo: File | null) => {
                    scannerStore.setPhoto(photo)
                },
                createScan: () => scannerStore.createScan(),
            }}/>

            <AnalysisLoaderDepsContext.Provider value={{
                scanningStatus: scannerStore.scanningStatus
            }}/>

            <ScanResultDepsContext.Provider value={{
                scanResult: scannerStore.scanResult,
            }}/>

            <div className="h-screen w-screen relative">

                <div className="fixed left-0 right-0 w-full bottom-28 flex justify-evenly z-10 pointer-events-none">
                    <ImagePicker/>

                    <div className="size-20"></div>

                    {scannerStore.photo
                        ? <RetakePhoto/>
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

                <PhotoScanner/>

                <AnalysisLoader />

                <ScanResult />
            </div>
        </ComposeChildren>
    );
});