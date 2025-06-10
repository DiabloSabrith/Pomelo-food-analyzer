'use client';
import { Scan } from "@/entities/scan";
import { ScanCard } from "@/entities/scan/ui/ScanCard";
import { ROUTES } from "@/shared/constants";
import { Button } from "@heroui/button";
import { Image } from "@heroui/image";
import { Link } from "@heroui/link";
import React, { FC } from 'react';

import noScans from '../assets/no-scans.png';

type ScanListProps = {
    scans: Scan[];
    onScanSelect: (scan: Scan) => void;
}

export const ScanList: FC<ScanListProps> = ({
    scans,
    onScanSelect
}) => {
    return (
        <div className="px-2">

            {scans.length === 0 && (
                <div className="flex-center fixed inset-0">
                    <div className="text-primary-dark flex-center flex-col max-w-xs">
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
                            className="mt-4 bg-accent-green shadow-accent-green"
                            size="md"
                            variant="shadow"
                            color="primary"
                        >
                            Начать сканирование
                        </Button>
                    </div>
                </div>
            )}

            {scans.length > 0 &&
                <ul className="flex flex-col gap-y-3">
                    {scans.map((scan) => (
                        <li key={scan.id} className="">
                            <ScanCard
                                scan={scan}
                                onClick={onScanSelect}
                            />
                        </li>
                    ))}

                    <li className="">
                        <p className="text-lg font-semibold text-center mt-4">
                            Продолжайте сканировать, чтобы следить за своим здоровьем :)
                        </p>
                    </li>
                </ul>
            }
        </div>
    );
}