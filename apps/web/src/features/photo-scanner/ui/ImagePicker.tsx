import React, {memo, FC, ChangeEvent, useRef} from 'react';
import {twJoin} from "tailwind-merge";
import {FaBolt, FaImage} from "react-icons/fa6";
import {Button} from "@heroui/react";
import {usePhotoScannerDeps} from "@/features/photo-scanner/deps";

interface ImagePickerProps {

}

export const ImagePicker: FC<ImagePickerProps> = ({}) => {

    const {
        setPhoto
    } = usePhotoScannerDeps();

    const fileInputRef = useRef<HTMLInputElement | null>(null);

    const handleClick = () => {
        fileInputRef.current?.click();
    };

    const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file && ['image/png', 'image/jpeg', 'image/jpg'].includes(file.type)) {
            const reader = new FileReader();
            console.log('qwewqe')
            reader.onload = () => {
                const base64String = reader.result;
                setPhoto(base64String as string);
            };
            reader.readAsDataURL(file);
        } else {
            alert('Выберите PNG, JPEG или JPG фотографию');
        }
    };

    return (
        <div className="fixed left-1/4 -translate-x-1/2 bottom-32 z-10">
            <label>
                <input
                    type="file"
                    accept="image/png,image/jpeg,image/jpg"
                    onChange={handleImageChange}
                    ref={fileInputRef}
                    className="hidden"
                />

                <Button
                    radius="full"
                    isIconOnly
                    aria-label="Toggle flash"
                    className={twJoin(
                        "size-18 bg-white shadow-xl text-lime-500",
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