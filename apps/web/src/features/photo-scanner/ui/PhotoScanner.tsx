import React, {memo, FC} from 'react';
import {observer} from "mobx-react-lite";
import {usePhotoScannerDeps} from "@/features/photo-scanner/deps";

interface ScannerProps {

}

export const PhotoScanner: FC<ScannerProps> = observer(({}) => {
    const {photoUploadProgress} = usePhotoScannerDeps();

    return (
        <div className="">
            Photo upload progress: {photoUploadProgress}
        </div>
    );
});