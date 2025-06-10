import { Scan, ScanType } from "@/entities/scan";
import { HistorySkeleton } from "@/pages/history/ui/HistorySkeleton";
import { getIndicatorBgColor, getTextColor } from "../model/colors";
import { ProductTags } from "./widgets/ProductTags";
import { Card, CardBody } from "@heroui/card";
import { Image } from "@heroui/image";
import { Progress, Spacer } from "@heroui/react";
import React, { FC, memo } from 'react';
import { twJoin } from "tailwind-merge";

import noPhoto from '../assets/no-photo-1.png';

interface ScanCardProps {
    scan: Scan;
    onClick?: (scan: Scan) => void;
}

export const ScanCard: FC<ScanCardProps> = memo(({
    scan,
    onClick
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
                        src={scan.photoUrl ?? ''}
                        // fallbackSrc={noPhoto.src}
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
                    <h1 className="text-base font-bold text-primary-dark truncate">
                        {scan.name || 'Без названия'}
                    </h1>
                    {/*<p className="text-default-500 line-clamp-4 leading-tight text-xs">*/}
                    {/*    {scan.composition}*/}
                    {/*</p>*/}
                    {/*{scan.analysis?.type === ScanType.FOOD && <p className="text-orange-500">*/}
                    {/*    {scan.analysis.additivesDangerIndex} из 100*/}
                    {/*</p>}*/}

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

                    {scan.analysis?.type !== ScanType.FOOD &&
                        <p className="text-zinc-500 text-sm font-medium mt-2">
                            Не удалось проанализировать состав продукта
                        </p>
                    }
                </div>
            </CardBody>

            {/*<CardFooter className="text-small flex flex-col gap-2">*/}
            {/*    <b>{scan.id}</b>*/}
            {/*    <p className="text-default-500">{scan.composition}</p>*/}
            {/*</CardFooter>*/}

        </Card>
    );
});