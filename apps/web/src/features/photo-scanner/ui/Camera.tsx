'use client';

import { usePhotoScannerDeps } from "@/features/photo-scanner/deps";
import { Torch } from "@/features/photo-scanner/ui/Torch";
import { observer } from "mobx-react-lite";
import { useCallback, useEffect, useRef, useState } from "react";
import Webcam from "react-webcam";

export const Camera = observer(() => {
    const {registerScannerButtonClickHandler} = usePhotoScannerDeps();
    const webcamRef = useRef<Webcam>(null);

    const [isReady, setIsReady] = useState(false);
    const [cameraError, setCameraError] = useState('');
    const [imageSrc, setImageSrc] = useState<string | null>(null);

    const handleUserMedia = () => {
        setIsReady(true);
        setCameraError('');
    }

    const handleUserMediaError = useCallback((error: Error | string) => {
        if (typeof error === 'string') {
            setCameraError(error);
        } else {
            setCameraError(`Ошибка камеры: ${error.name} - ${error.message}`);
        }
    }, [setCameraError]);

    const capture = useCallback(() => {
        if (!webcamRef.current) return false;

        const image = webcamRef.current.getScreenshot(
            // {
            // height: 1280,
            // width: 720
            // height: 1920,
            // width: 1080
            // }
        );

        if (!image) return setCameraError("Не удалось сделать снимок");

        setImageSrc(image);
    }, [webcamRef, setImageSrc, setCameraError]);

    useEffect(() => {
        registerScannerButtonClickHandler(capture);
        return () => registerScannerButtonClickHandler(() => null);
    }, [capture, registerScannerButtonClickHandler]);

    return (
        <div className="absolute inset-0 bg-black"> {/* Добавлен bg-black для фона, если камера не сразу загрузится */}
            <Torch webcamRef={webcamRef} isCameraReady={isReady}/>

            <Webcam
                className="w-full h-full object-cover" // object-cover лучше, чем bg-black на самой камере
                ref={webcamRef}
                audio={false}
                screenshotQuality={1}
                screenshotFormat="image/jpeg"
                forceScreenshotSourceSize={true}

                // Video resolution
                // height={1920}
                // width={1080}

                onUserMediaError={handleUserMediaError}
                onUserMedia={handleUserMedia}

                videoConstraints={{
                    facingMode: "environment",
                    // width: {ideal: 720},
                    // height: {ideal: 1280},
                    // aspectRatio: 9/16,
                    frameRate: {ideal: 30, max: 60},
                    // width: {
                    //     min: 640,
                    //     max: 2560,
                    //     ideal: 2560
                    // },
                    // height: {
                    //     min: 360,
                    //     max: 1440,
                    //     ideal: 1440
                    // },

                    width: {
                        min: 640,
                        max: 2560,
                        ideal: 1920

                    },
                    height: {
                        min: 360,
                        max: 1440,
                        ideal: 1080
                    },
                }}
            />

            {cameraError && (
                <div
                    className="absolute top-4 left-1/2 -translate-x-1/2 bg-red-500 text-white p-2 rounded shadow-md z-10">
                    {cameraError}
                    <button onClick={() => setCameraError('')} className="ml-2 text-sm underline">Закрыть</button>
                </div>
            )}

            {imageSrc && <img src={imageSrc} alt="" className="mt-10"/>}


        </div>
    );
});