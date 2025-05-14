'use client';

import {usePhotoScannerDeps} from "@/features/photo-scanner/deps";
import {observer} from "mobx-react-lite";
import {useCallback, useEffect, useRef, useState} from "react";
import Webcam from "react-webcam";
import {Button} from "@heroui/react";
import {FaBolt} from "react-icons/fa6";

export const Camera = observer(() => {
    const {registerScannerButtonClickHandler} = usePhotoScannerDeps();
    const webcamRef = useRef<Webcam>(null);

    const [error, setError] = useState('');
    const [imageSrc, setImageSrc] = useState('')
    const [isFlashEnabled, setIsFlashEnabled] = useState(false);

    const toggleFlash = useCallback(async () => {
        if (!webcamRef.current) return;

        const stream = webcamRef.current.stream;
        if (!stream) return;

        const videoTrack = stream.getVideoTracks()[0];
        try {
            const capabilities = videoTrack.getCapabilities();
            if (!capabilities.torch) setError('Ваше устройство не поддерживает фонарик');

            await videoTrack.applyConstraints({
                advanced: [{torch: !isFlashEnabled}],
            });

            setIsFlashEnabled(!isFlashEnabled);
        } catch (error) {
            console.error("Ошибка при управлении фонариком:", error);
            alert("Не удалось включить/выключить фонарик");
        }
    }, [isFlashEnabled]);

    const capture = useCallback(() => {
        const imageSrc = webcamRef.current?.getScreenshot();
        setImageSrc(imageSrc || '');
    }, [webcamRef]);

    useEffect(() => {
        registerScannerButtonClickHandler(capture);
        return () => registerScannerButtonClickHandler(() => null);
    }, []);

    useEffect(() => {
        console.log(error);
    }, [error]);

    return (
        <div className="absolute inset-0">
            <Button
                radius="full"
                isIconOnly
                aria-label="Toggle flash"
                className="fixed top-7 right-7 size-12 bg-white shadow-xl z-10 text-lime-500"
                onPress={toggleFlash}
            >
                <FaBolt className="size-8" />
            </Button>

            <Webcam
                className="w-full h-full object-cover bg-black"
                ref={webcamRef}
                height={1920}
                screenshotFormat="image/jpeg"
                width={1080}

                audio={false}
                onUserMediaError={() => {
                    console.log('no access to camera')
                }}
                videoConstraints={{
                    facingMode: "environment",
                    aspectRatio: {ideal: 1.777}
                }}
            />

            {imageSrc && <img src={imageSrc} alt="" className="mt-10"/>}


        </div>
    );
});