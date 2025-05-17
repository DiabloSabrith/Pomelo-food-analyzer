import React, {memo, FC, ChangeEvent, useRef} from 'react';
import {twJoin} from "tailwind-merge";
import {FaBolt, FaImage} from "react-icons/fa6";
import {Button} from "@heroui/button";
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
            // const reader = new FileReader();
            // reader.onload = () => {
            //     const base64String = reader.result;
            //     setPhoto(base64String as string);
            // };
            // reader.readAsDataURL(file);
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
                    onChange={handleImageChange}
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