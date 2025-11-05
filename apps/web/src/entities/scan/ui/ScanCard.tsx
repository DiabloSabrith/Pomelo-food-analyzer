import { Scan, ScanType } from "@/entities/scan";
import { Card, CardBody } from "@heroui/card";
import { Image } from "@heroui/image";
import { Progress } from "@heroui/progress";
import { Spacer } from "@heroui/spacer";
import { formatDate, formatDateString } from "@/shared/lib/dates/format-date";
import React, { FC, memo } from 'react';
import { twJoin } from "tailwind-merge";
import { getIndicatorBgColor, getTextColor } from "../model/colors";
import { ProductTags } from "@/entities/scan";

interface ScanCardProps {
    scan: Scan;
    onClick?: (scan: Scan) => void;
}

export const ScanCard: FC<ScanCardProps> = memo(({
    scan,
    onClick,
}) => {

    const adi = scan.analysis?.type === ScanType.FOOD && scan.analysis?.additivesDangerIndex || 0;

    return (
        <Card
            isPressable
            shadow="sm"
            onPress={() => onClick?.(scan)}
            className="w-full rounded-3xl z-0"
        >
            <CardBody className="grid grid-cols-12 gap-3">

                {/* ADI progress bar */}
                {scan.analysis?.type === ScanType.FOOD &&
                    <div className="col-span-12">
                        <Progress
                            value={adi}
                            label={`${adi} из 100`}
                            className="relative h-5 block"
                            classNames={{
                                track       : "h-5 z-0",
                                indicator   : getIndicatorBgColor(adi),
                                labelWrapper: "absolute inset-0 flex items-center justify-start z-[1]",
                                label       : twJoin(
                                    getTextColor(adi),
                                    "text-center text-xs font-semibold",
                                    "pl-2"
                                )
                            }}
                        />
                    </div>
                }

                <div className="col-span-4 aspect-square">
                    <Image
                        src={scan.photoUrl || '/images/no-scan-photo.png'}
                        isBlurred
                        alt={scan.name || 'Фото продукта'}
                        className="aspect-square object-center object-cover z-0 rounded-2xl"
                        shadow="sm"
                        loading="lazy"
                        width="100%"
                        classNames={{
                            wrapper: "bg-cover bg-center h-full w-full bg-content3",
                            img    : "size-full",
                        }}
                    />
                </div>

                <div className="flex flex-col col-span-8">
                    <h1 className="text-base font-bold text-title-black truncate">
                        {scan.name || 'Без названия'}
                    </h1>

                    <Spacer x={8}/>

                    {scan.analysis?.type === ScanType.FOOD && <>
                        <ProductTags
                            hasSugar={scan.analysis.hasSugar}
                            hasFlavors={scan.analysis.hasFlavors}
                            hasPreservatives={scan.analysis.hasPreservatives}
                            hasColoring={scan.analysis.hasColoring}
                            size="sm"
                            className="gap-1"
                            variant="shadow"
                            classNames={{
                                base: "text-xs py-0 px-0.5"
                            }}
                        />
                    </>}

                    {/* Scan creation time */}
                    {scan.createdAt && <span className="text-xs text-gray-400 ml-auto mt-auto">
                        {formatDateString(scan.createdAt.toString(), 'H:i')}
                    </span>}

                    {scan.analysis?.type !== ScanType.FOOD &&
                        <p className="text-zinc-500 text-sm font-medium mt-2">
                            Не удалось проанализировать состав продукта
                        </p>
                    }

                    {/* Scan creation time */}
                    {scan.createdAt && <span className="text-xs text-gray-400 ml-auto mt-auto">
                        {formatDateString(scan.createdAt.toString(), 'H:i')}
                    </span>}
                </div>
            </CardBody>
        </Card>
    );
});