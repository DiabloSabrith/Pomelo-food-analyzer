import { Card, CardHeader } from "@heroui/card";
import { Skeleton } from "@heroui/skeleton";
import { FC } from "react";

type SkeletonProps = {
    anyAddInfo?: boolean
};

export const CardSkeleton : FC<SkeletonProps> = ({
    anyAddInfo = false
}) => {
    return (
        <Card className="bg-white">
            <CardHeader className="pb-1">
                <div className="flex items-start gap-4 justify-between w-full">
                    <Skeleton className="rounded-lg">
                        <div className="size-10"></div>
                    </Skeleton>

                    { anyAddInfo && 
                    <Skeleton className="rounded-lg">
                        <div className="size-10"></div>
                    </Skeleton> }
                </div>
            </CardHeader>
            <div className="flex flex-col gap-2 p-4">
                <Skeleton className="h-5 w-32 rounded-lg">
                     <div className="h-10 w-20"></div>
                </Skeleton>
                <Skeleton className="rounded-lg">
                    <div className="h-4 w-32"></div>
                </Skeleton>
            </div>
        </Card>
    )
}