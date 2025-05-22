'use client';

import { usePhotoScannerDeps } from "@/features/photo-scanner/deps";
import { CameraError } from "@/features/photo-scanner/ui/CameraError";
import { Torch } from "@/features/photo-scanner/ui/Torch";
import { dataUriToFile } from "@/shared/lib/dataUriToFile";
import { observer } from "mobx-react-lite";
import { FC, Ref, useCallback, useImperativeHandle, useRef, useState } from "react";
import Webcam from "react-webcam";

export type CameraRefType = { capture: () => void };

type CapturePhotoProps = {
    cameraRef?: Ref<CameraRefType>;
};

export const CapturePhoto: FC<CapturePhotoProps> = observer(({cameraRef}) => {
    const {
              photo,
              setPhoto,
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
        setIsReady(false);
    }, [webcamRef, setPhoto, setCameraError, showWebcam]);

    // Parent can call this function
    useImperativeHandle(cameraRef, () => ({
        capture: capture,
    }));

    return (
        <div
            className="absolute inset-0 bg-zinc-900"
        >
            <CameraError
                rawError={cameraError}
                retryCameraAccess={retryCameraAccess}
            />

            {(showWebcam && !photo)
                ? <>
                    <Torch webcamRef={webcamRef} isCameraReady={isReady}/>

                    <Webcam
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
                </>
                : null
            }
        </div>
    );
});