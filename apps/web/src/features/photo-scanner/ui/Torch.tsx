'use client';
import { Button } from "@heroui/react";
import React, { FC, memo, RefObject, useCallback, useEffect, useState } from 'react';
import { FaBolt } from "react-icons/fa6";
import Webcam from "react-webcam";
import { twJoin } from "tailwind-merge";

interface TorchProps {
    webcamRef: RefObject<Webcam|null>;
}

export const Torch: FC<TorchProps> = memo(({
    webcamRef
}) => {
    const [isFlashEnabled, setIsFlashEnabled] = useState(false);

    const [hasTorch, setHasTorch] = useState(false);
    useEffect(() => {
        console.log(webcamRef)
        if(!webcamRef.current) return;
        const stream = webcamRef.current.stream;
        if (!stream) return;

        try {
            const videoTrack = stream.getVideoTracks()[0];
            const capabilities = videoTrack.getCapabilities();
            setHasTorch(('torch' in capabilities));
        } catch (error) {
            console.log("No torch", error);
            setHasTorch(false);
        }
    }, [webcamRef]);

    console.log(hasTorch)

    const toggleTorch = useCallback(async () => {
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
            isDisabled={true}
            aria-label="Toggle flash"
            className={twJoin(
                "fixed top-7 right-7 size-12 bg-white shadow-xl z-10 ",
                isFlashEnabled
                    ? "text-lime-500"
                    : "text-slate-800"
            )}
            onPress={toggleTorch}
            disabled={!hasTorch}
        >
            <FaBolt className="size-8" />
        </Button>
    );
});