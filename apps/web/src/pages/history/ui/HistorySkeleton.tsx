import { Card, CardBody } from "@heroui/card";
import { Skeleton } from "@heroui/skeleton";
import { Spacer } from "@heroui/spacer";
import React, { FC } from 'react';

export const HistorySkeleton: FC = () => {

    return (
        <div className="flex flex-col gap-y-3 px-2">
            {Array(5).fill(0).map((_, i) => (
                <Card
                    key={i}
                    shadow="sm"
                    className="w-full rounded-3xl z-0"
                >
                    <CardBody className="grid grid-cols-12 gap-3">
                        {/* ADI progress bar */}
                        <Skeleton
                            className="col-span-12 h-5 rounded-full"
                        />

                        <div className="col-span-4 aspect-square">
                            {/* Image */}
                            <Skeleton
                                className="aspect-square rounded-2xl size-full"
                            />
                        </div>

                        <div className="flex flex-col col-span-8">
                            <Skeleton
                                className="w-fell h-4 my-1 rounded-lg"
                            />
                            {/*<p className="text-default-500 line-clamp-4 leading-tight text-xs">*/}
                            {/*    {scan.composition}*/}
                            {/*</p>*/}
                            {/*{scan.analysis?.type === ScanType.FOOD && <p className="text-orange-500">*/}
                            {/*    {scan.analysis.additivesDangerIndex} из 100*/}
                            {/*</p>}*/}

                            <Spacer x={8}/>

                            <div className="flex flex-wrap gap-1">
                                <Skeleton className="w-1/3 h-6 rounded-full"/>
                                <Skeleton className="w-3/5 h-6 rounded-full"/>
                                <Skeleton className="w-2/4 h-6 rounded-full"/>
                                <Skeleton className="w-2/5 h-6 rounded-full"/>
                            </div>

                        </div>
                    </CardBody>
                </Card>
            ))}
        </div>
    );
}