'use client';

import { usePhotoScannerDeps } from "@/features/photo-scanner/deps";
import { observer } from "mobx-react-lite";
import { useCallback, useEffect, useRef } from "react";
import Webcam from "react-webcam";

export const Camera = observer(() => {
    const { registerScannerButtonClickHandler } = usePhotoScannerDeps();
    const webcamRef = useRef<Webcam>(null);

    const capture = useCallback(() => {
        const imageSrc = webcamRef.current?.getScreenshot();
        console.log(imageSrc);
    }, [webcamRef]);

    useEffect(() => {
        registerScannerButtonClickHandler(capture);
        return () => registerScannerButtonClickHandler(() => {
        });
    }, []);

    return (
        <div className="">
            <Webcam
                ref={webcamRef}
                height={1920}
                screenshotFormat="image/jpeg"
                width={1080}
                videoConstraints={{
                    facingMode: "environment",
                }}

            />
        </div>
    );
});