'use client';

import { usePhotoScannerDeps } from "@/features/photo-scanner/deps";
import { Camera } from "@/features/photo-scanner/ui/Camera";
import { observer } from "mobx-react-lite";
import React, { FC } from 'react';

interface ScannerProps {

}

export const PhotoScanner: FC<ScannerProps> = observer(({}) => {
    const {
              photoUploadProgress,
              registerScannerButtonClickHandler
          } = usePhotoScannerDeps();

    // // Register the ScannerButton click handler
    // useEffect(() => {
    //     registerScannerButtonClickHandler(() => {
    //         console.log("Take a photo :2");
    //     });
    //
    //     return () => registerScannerButtonClickHandler(() => {});
    // }, [registerScannerButtonClickHandler]);

    return (
        <div className="">
            Photo upload progress: {photoUploadProgress}

            <Camera />
        </div>
    );
});