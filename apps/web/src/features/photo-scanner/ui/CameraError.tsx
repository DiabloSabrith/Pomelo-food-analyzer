import { Button } from "@heroui/button";
import React, { FC, useEffect, useState } from 'react';
import { FaCamera } from "react-icons/fa6";

type CameraErrorType = {
    type: 'CameraError' | 'NotAllowedError';
    error: Error | string;
    message: string;
}

interface CameraErrorProps {
    retryCameraAccess: () => void;
    rawError: Error | string | undefined
}

export const CameraError: FC<CameraErrorProps> = ({
    retryCameraAccess,
    rawError
}) => {
    const [error, setError] = useState<CameraErrorType | undefined>(undefined);

    useEffect(() => {
        if (!rawError) return setError(undefined);

        if (typeof rawError === 'string') {
            setError({
                type   : 'CameraError',
                message: rawError,
                error  : new Error(rawError),
            });
        } else {
            if (rawError.name === 'NotAllowedError') {
                setError({
                    type   : 'NotAllowedError',
                    message: "Кажется, вы запретили доступ к камере",
                    error  : rawError,
                });
            } else {
                setError({
                    type   : 'CameraError',
                    message: `Ошибка камеры: ${rawError.name} - ${rawError.message}`,
                    error  : rawError,
                });
            }
        }
    }, [rawError, setError]);

    // return (
    //     <div
    //         className="absolute top-1/2 left-1/2 -translate-1/2 flex flex-col items-center p-6 bg-white/90 text-zinc-800 rounded-3xl shadow-xl w-xs z-10"
    //     >
    //         <FaCamera className="size-18 mb-3"/>
    //         <h2 className="text-lg font-semibold text-gray-800 mb-2 text-center">
    //             Анализ состава по фото
    //         </h2>
    //
    //         <p className="text-gray-600 text-sm mb-4 text-center">
    //             Временно не доступен. Воспользуйтесь ручным вводом ✏️
    //         </p>
    //
    //         <Button
    //             onPress={() => window.location.reload()}
    //             color="primary"
    //             radius="lg"
    //             className="bg-lime-600 text-zinc-200"
    //         >
    //             Перезагрузить
    //         </Button>
    //     </div>
    // );

    if (!error) return null;

    if (error?.type == 'NotAllowedError')
        return (
            <div
                className="absolute top-1/2 left-1/2 -translate-1/2 flex flex-col items-center p-6 bg-white/70 text-zinc-800 rounded-3xl shadow-xl w-xs z-10"
            >
                <FaCamera className="size-18 mb-3"/>
                <h2 className="text-lg font-semibold text-gray-800 mb-2 text-center">
                    Кажется, вы запретили доступ к камере
                </h2>

                <p className="text-gray-600 text-sm mb-4 text-center">
                    Нажмите на значок рядом с названием сайта и выберите "Разрешить" в разделе "Камера".
                </p>

                <Button
                    onPress={retryCameraAccess}
                    color="primary"
                    radius="lg"
                    className="bg-lime-600 text-zinc-200"
                >
                    Попробовать снова
                </Button>
            </div>
        );

    return (
        <div
            className="absolute top-1/2 left-1/2 -translate-1/2 flex flex-col items-center p-6 bg-white/90 text-zinc-800 rounded-3xl shadow-xl w-xs z-10"
        >
            <FaCamera className="size-18 mb-3"/>
            <h2 className="text-lg font-semibold text-gray-800 mb-2 text-center">
                Не удалось сделать снимок
            </h2>

            <p className="text-gray-600 text-sm mb-4 text-center">
                Что-то пошло не так, попробуйте перезагрузить страницу или проверить, что камера работает.
            </p>

            <Button
                onPress={() => window.location.reload()}
                color="primary"
                radius="lg"
                className="bg-lime-600 text-zinc-200"
            >
                Перезагрузить
            </Button>
        </div>
    );
}