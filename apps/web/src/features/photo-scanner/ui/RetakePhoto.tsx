import { usePhotoScannerDeps } from "@/features/photo-scanner/deps";
import { SquareButton } from "@/shared/ui/buttons/SquareButton";
import { useReachGoalCallback } from "@/shared/yandex-metrika/lib";
import React, { FC } from 'react';
import { FaXmark } from "react-icons/fa6";

export const RetakePhoto: FC = () => {
    const reachGoal = useReachGoalCallback()
    const { retakePhoto } = usePhotoScannerDeps();

    return (
        <SquareButton
            ariaLabel="Перефотографировать"
            onPress={() => {
                reachGoal('retake-photo');
                retakePhoto();
            }}
        >
            <FaXmark className="size-10"/>
        </SquareButton>
    );
}