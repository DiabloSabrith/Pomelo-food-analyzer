import { usePhotoScannerDeps } from "@/features/photo-scanner/deps";
import { Button } from "@heroui/button";
import React, { ChangeEvent, FC, useRef } from 'react';
import { FaImage } from "react-icons/fa6";
import { twJoin } from "tailwind-merge";

export const SelectPhotoFromGallery: FC = () => {
    const { setPhoto } = usePhotoScannerDeps();

    const fileInputRef = useRef<HTMLInputElement | null>(null);

    const handleClick = () => {
        fileInputRef.current?.click();
    };

    const handlePhotoChange = (event: ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file && ['image/png', 'image/jpeg', 'image/jpg'].includes(file.type)) {
            setPhoto(file);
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

                <Button
                    isIconOnly
                    aria-label="Toggle flash"
                    className={twJoin(
                        "size-20 bg-white shadow-xl text-lime-600 rounded-4xl",
                    )}
                    type="button"
                    onPress={handleClick}
                >
                    <FaImage className="size-12" />
                </Button>
            </label>
        </div>
    );
}