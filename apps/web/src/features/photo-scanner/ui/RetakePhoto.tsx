import { usePhotoScannerDeps } from "@/features/photo-scanner/deps";
import { Button } from "@heroui/button";
import React, { FC } from 'react';
import { FaXmark } from "react-icons/fa6";
import { twJoin } from "tailwind-merge";

export const RetakePhoto: FC = () => {
    const {retakePhoto} = usePhotoScannerDeps();

    return (
        <Button
            isIconOnly
            aria-label="Retake photo"
            className={twJoin(
                "size-20 bg-white shadow-xl text-lime-600 rounded-4xl pointer-events-auto",
            )}
            type="button"
            onPress={retakePhoto}
        >
            <FaXmark className="size-12" />
        </Button>
    );
}