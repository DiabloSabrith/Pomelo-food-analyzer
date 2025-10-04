import { ScanType } from "@/entities/scan";
import { useScannerButton } from "@/features/photo-scanner/lib/use-scanner-button";
import { CapturePhoto } from "@/features/photo-scanner/ui/CapturePhoto";
import { PhotoPreview } from "@/features/photo-scanner/ui/PhotoPreview";
import { QuotaBalance } from "@/features/quota";
import { ScannerTypeSelector } from "@/features/scanner-type-selector";
import React, { FC, useState } from 'react';

export const PhotoScanner: FC = () => {
    const { cameraRef } = useScannerButton();

    // TODO: сделать селектор типа сканирования
    const [scannerType, setScannerType] = useState(ScanType.FOOD);

    return (
        <>
            <CapturePhoto cameraRef={cameraRef}/>

            <PhotoPreview/>

            <div className="fixed top-7 h-12 flex-center left-4">
                <ScannerTypeSelector scannerType={scannerType} setScannerType={setScannerType}/>
            </div>

            <div className="fixed top-7 h-12 w-full flex-center">
                <QuotaBalance/>
            </div>

        </>
    );
}