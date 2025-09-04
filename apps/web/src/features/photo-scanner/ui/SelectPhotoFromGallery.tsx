import { usePhotoScannerDeps } from "@/features/photo-scanner/deps";
import { SquareButton } from "@/shared/ui/buttons/SquareButton";
import { useReachGoalCallback } from "@/shared/yandex-metrika/lib";
import React, { ChangeEvent, FC, useRef } from 'react';
import { FaImage } from "react-icons/fa6";

export const SelectPhotoFromGallery: FC = () => {
    const reachGoal = useReachGoalCallback();
    const { setPhoto } = usePhotoScannerDeps();
    const fileInputRef = useRef<HTMLInputElement | null>(null);

    const handleClick = () => {
        fileInputRef.current?.click();
    };

    const handlePhotoChange = (event: ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file && ['image/png', 'image/jpeg', 'image/jpg'].includes(file.type)) {
            setPhoto(file);
            reachGoal('upload-from-gallery');
        } else {
            alert('Выберите PNG, JPEG или JPG фотографию');
        }
    };

    return (
        <div className="pointer-events-auto">
            <label>
                <input
                    type="file"
                    accept="image/png,image/jpeg,image/jpg"
                    onChange={handlePhotoChange}
                    ref={fileInputRef}
                    className="hidden"
                />

                <SquareButton
                    ariaLabel="Выбрать фото из галереи"
                    onPress={handleClick}
                >
                    <FaImage className="size-7" />
                </SquareButton>
            </label>
        </div>
    );
}