'use client';

import { usePhotoScannerDeps } from "@/features/photo-scanner/deps";
import { CameraError } from "@/features/photo-scanner/ui/CameraError";
import { Torch } from "@/features/photo-scanner/ui/Torch";
import { observer } from "mobx-react-lite";
import { useCallback, useEffect, useRef, useState } from "react";
import Webcam from "react-webcam";
import {ImagePicker} from "@/features/photo-scanner/ui/ImagePicker";
import {dataUriToFile} from "@/shared/lib/dataUriToFile";
import {microserviceUrls} from "@app/config/microservice-urls";

export const Camera = observer(() => {
    const {
        registerScannerButtonClickHandler,
        photo,
        setPhoto,
        createScan
    } = usePhotoScannerDeps();

    const webcamRef = useRef<Webcam>(null);

    const [showWebcam, setShowWebcam] = useState(true);
    const [isReady, setIsReady] = useState(false);
    const [cameraError, setCameraError] = useState<Error | string | undefined>();

    const handleUserMedia = () => {
        setIsReady(true);
        setCameraError(undefined);
    }

    const retryCameraAccess = () => {
        setCameraError(undefined);
        setShowWebcam(true);
    };

    const handleUserMediaError = (error: Error | string) => {
        setCameraError(error);
        setShowWebcam(false);
    }

    const capture = useCallback(() => {
        if (!showWebcam) return setShowWebcam(true);
        if (!webcamRef.current) return false;

        const screenshot = webcamRef.current.getScreenshot(
            // {
            // height: 1280,
            // width: 720
            // height: 1920,
            // width: 1080
            // }
        );

        if (!screenshot) return setCameraError("Не удалось сделать снимок");

        setPhoto(dataUriToFile(screenshot, 'scan'));
    }, [webcamRef, setPhoto, setCameraError, showWebcam]);

    const handleScannerButtonClick = async () => {
        // Take a photo
        if (!photo) {
            capture();
        }

        if (photo) {
            createScan();
        }
    }

    useEffect(() => {
        registerScannerButtonClickHandler(handleScannerButtonClick);
        return () => registerScannerButtonClickHandler(() => null);
    }, [handleScannerButtonClick, registerScannerButtonClickHandler]);

    return (
        <div
            className="absolute inset-0 bg-zinc-900"
        >
            <Torch webcamRef={webcamRef} isCameraReady={isReady}/>

            <CameraError
                rawError={cameraError}
                retryCameraAccess={retryCameraAccess}
            />

            {(showWebcam && !photo)
                ? <Webcam
                    className="size-full object-cover"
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
                        frameRate: { ideal: 30, max: 60 },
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

                        width : {
                            min  : 640,
                            max  : 2560,
                            ideal: 1920
                        },
                        height: {
                            min  : 360,
                            max  : 1440,
                            ideal: 1080
                        },
                    }}
                />
                : null
            }

            {photo &&
                <img
                    src={URL.createObjectURL(photo)}
                    alt=""
                    className="size-full object-cover"
                />
            }
        </div>
    );
});