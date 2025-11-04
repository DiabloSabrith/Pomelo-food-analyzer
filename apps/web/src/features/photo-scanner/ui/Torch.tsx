import { useReachGoalCallback } from "@/shared/yandex-metrika/lib";
import { Button } from "@heroui/button";
import React, { FC, RefObject, useCallback, useEffect, useState } from 'react';
import { FaBolt } from "react-icons/fa6";
import Webcam from "react-webcam";
import { twJoin } from "tailwind-merge";

interface TorchProps {
    isCameraReady: boolean;
    webcamRef: RefObject<Webcam | null>;
}

export const Torch: FC<TorchProps> = ({
    isCameraReady,
    webcamRef
}) => {
    const reachGoal = useReachGoalCallback();
    const [isFlashEnabled, setIsFlashEnabled] = useState(false);

    // When camera is ready, check if torch is supported
    const [hasTorch, setHasTorch] = useState(false);
    useEffect(() => {
        if (!isCameraReady) return;

        const checkTorchSupport = () => {
            if (!webcamRef.current) {
                console.log("Webcam ref is not available");
                return;
            }

            const capabilities = webcamRef.current.stream?.getVideoTracks()[0]?.getCapabilities();
            if (!capabilities) return;

            try {
                const torchSupported = 'torch' in capabilities;
                setHasTorch(torchSupported);
            } catch (error) {
                setHasTorch(false);
            }
        };

        checkTorchSupport();
    }, [webcamRef, isCameraReady]);

    const toggleFlash = useCallback(async () => {
        if (!webcamRef.current || !hasTorch) return;

        const stream = webcamRef.current.stream;
        if (!stream) return;

        const videoTrack = stream.getVideoTracks()[0];
        try {
            await videoTrack.applyConstraints({
                advanced: [{ torch: !isFlashEnabled } as MediaTrackConstraintSet],
            });

            setIsFlashEnabled(prev => !prev);
            reachGoal('enable-torch');
        } catch (error) {
            console.log("Can't turn on a torch:", error);
        }
    }, [isFlashEnabled, hasTorch]);

    return (
        <div className="fixed top-4 h-12 flex-center right-4 z-10">
            <Button
                radius="full"
                isIconOnly
                aria-label="Toggle flash"
                className={twJoin(
                    "h-7 w-20 bg-white shadow-xl z-10 ",
                    isFlashEnabled
                        ? "text-lime-500"
                        : "text-slate-800"
                )}
                onPress={toggleFlash}
                isDisabled={!hasTorch}
            >
                <FaBolt className="size-5"/>
            </Button>
        </div>
    );
}