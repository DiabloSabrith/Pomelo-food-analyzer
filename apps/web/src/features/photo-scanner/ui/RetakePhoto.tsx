import { usePhotoScannerDeps } from "@/features/photo-scanner/deps";
import { Button } from "@heroui/button";
import React, { FC } from 'react';
import { FaXmark } from "react-icons/fa6";
import { twJoin } from "tailwind-merge";
import {SquareButton} from "@/shared/ui/buttons/SquareButton";

export const RetakePhoto: FC = () => {
    const {retakePhoto} = usePhotoScannerDeps();

    return (
        <SquareButton
            ariaLabel="Перефотографировать"
            onPress={retakePhoto}
        >
            <FaXmark className="size-10" />
        </SquareButton>
    );
}