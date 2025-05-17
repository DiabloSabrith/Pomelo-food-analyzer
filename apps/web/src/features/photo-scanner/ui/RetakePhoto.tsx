import React, {FC} from 'react';
import {twJoin} from "tailwind-merge";
import {FaXmark} from "react-icons/fa6";
import {Button} from "@heroui/button";
import {usePhotoScannerDeps} from "@/features/photo-scanner/deps";

export const RetakePhoto: FC = () => {
    const {setPhoto} = usePhotoScannerDeps();

    return (
        <Button
            isIconOnly
            aria-label="Retake photo"
            className={twJoin(
                "size-20 bg-white shadow-xl text-lime-600 rounded-4xl pointer-events-auto",
            )}
            type="button"
            onPress={() => setPhoto(null)}
        >
            <FaXmark className="size-12" />
        </Button>
    );
}