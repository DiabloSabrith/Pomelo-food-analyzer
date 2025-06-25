import { useScannerButton } from "@/features/photo-scanner/lib/use-scanner-button";
import { CapturePhoto } from "@/features/photo-scanner/ui/CapturePhoto";
import { PhotoPreview } from "@/features/photo-scanner/ui/PhotoPreview";
import React, { FC } from 'react';

export const PhotoScanner: FC = () => {
    const {cameraRef} = useScannerButton();

    return (
        <>
            <CapturePhoto cameraRef={cameraRef}/>

            <PhotoPreview/>
        </>
    );
}