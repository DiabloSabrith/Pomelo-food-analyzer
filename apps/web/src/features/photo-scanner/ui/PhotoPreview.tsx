import { usePhotoScannerDeps } from "@/features/photo-scanner/deps";
import React, { FC } from 'react';

export const PhotoPreview: FC = () => {
    const {photo} = usePhotoScannerDeps();

    if(!photo) return;

    return (
        <img
            src={URL.createObjectURL(photo)}
            alt="Фото состава"
            className="size-full object-cover absolute inset-0"
        />
    );
}