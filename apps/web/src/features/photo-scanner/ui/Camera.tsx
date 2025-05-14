'use client';

import {usePhotoScannerDeps} from "@/features/photo-scanner/deps";
import {observer} from "mobx-react-lite";
import {useCallback, useEffect, useRef, useState} from "react";
import Webcam from "react-webcam";
import {Torch} from "@/features/photo-scanner/ui/Torch";

export const Camera = observer(() => {
    const {registerScannerButtonClickHandler} = usePhotoScannerDeps();
    const webcamRef = useRef<Webcam>(null);

    const [error, setError] = useState('');
    const [imageSrc, setImageSrc] = useState('')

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
            <Torch webcamRef={webcamRef} />

            <Webcam
                className="w-full h-full object-cover bg-black"
                ref={webcamRef}
                height={1280}
                width={720}
                screenshotFormat="image/jpeg"
                screenshotQuality={1}
                forceScreenshotSourceSize={true}

                audio={false}
                onUserMediaError={() => {
                    console.log('no access to camera')
                }}
                videoConstraints={{
                    facingMode: "environment",
                    aspectRatio: {ideal: 1.777},
                    frameRate: 60
                    // noiseSuppression: false
                }}

            />

            {imageSrc && <img src={imageSrc} alt="" className="mt-10"/>}


        </div>
    );
});