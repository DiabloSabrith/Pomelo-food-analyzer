import { Skeleton } from "@heroui/react";
import { FC } from 'react';

export const HistorySkeleton: FC = () => {

    return (
        <div className="">
            <Skeleton className="w-full h-32 rounded-3xl"/>
            <Skeleton className="w-full h-32 rounded-3xl"/>
            <Skeleton className="w-full h-32 rounded-3xl"/>
        </div>
    );
}