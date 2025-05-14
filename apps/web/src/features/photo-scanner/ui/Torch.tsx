import React, {memo, FC, Ref, useState, useCallback, RefObject} from 'react';
import Webcam from "react-webcam";
import {FaBolt} from "react-icons/fa6";
import {Button} from "@heroui/react";
import {twJoin} from "tailwind-merge";

interface TorchProps {
    webcamRef: RefObject<Webcam|null>;
}

export const Torch: FC<TorchProps> = ({
    webcamRef
}) => {
    const [isFlashEnabled, setIsFlashEnabled] = useState(false);

    const toggleFlash = useCallback(async () => {
        if (!webcamRef.current) return;

        const stream = webcamRef.current.stream;
        if (!stream) return;

        const videoTrack = stream.getVideoTracks()[0];
        try {
            const capabilities = videoTrack.getCapabilities();
            if (!('torch' in capabilities)) return;

            await videoTrack.applyConstraints({
                advanced: [{torch: !isFlashEnabled} as MediaTrackConstraintSet],
            });

            setIsFlashEnabled(prev => !prev);
        } catch (error) {
            console.log("Can't turn on a torch:", error);
        }
    }, [isFlashEnabled]);

    return (
        <Button
            radius="full"
            isIconOnly
            aria-label="Toggle flash"
            className={twJoin(
                "fixed top-7 right-7 size-12 bg-white shadow-xl z-10 ",
                isFlashEnabled
                    ? "text-lime-500"
                    : "text-slate-800"
            )}
            onPress={toggleFlash}
        >
            <FaBolt className="size-8" />
        </Button>
    );
}