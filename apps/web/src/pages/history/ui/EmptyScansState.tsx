import { ROUTES } from "@/shared/consts";
import { Button } from "@heroui/button";
import { Image } from "@heroui/image";
import { Link } from "@heroui/link";
import React, { FC } from 'react';

import noScans from '../assets/no-scans.png';

export const EmptyScansState: FC = () => {
    return (
        <div className="flex-center fixed inset-0">
            <div className="text-background-dark flex-center flex-col max-w-xs">
                <Image
                    alt=""
                    className="w-full"
                    src={noScans.src}
                />

                <h2 className="text-xl font-extrabold text-center font-nunito">
                    Сканов пока нет
                </h2>

                <p className="mt-2 text-base text-zink-500 text-center">
                    Фотографируй этикетки с составом <br/>
                    и получай детальный анализ продуктов
                </p>

                <Button
                    as={Link}
                    href={ROUTES.SCANNER}
                    className="mt-4 bg-primary-green shadow-primary-green text-title-white"
                    size="md"
                    variant="shadow"
                    color="primary"
                >
                    Начать сканирование
                </Button>
            </div>
        </div>
    );
};

