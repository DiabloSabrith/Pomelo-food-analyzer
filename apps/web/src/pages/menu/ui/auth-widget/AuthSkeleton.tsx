import { Skeleton } from "@heroui/skeleton";
import { FC } from 'react';

export const AuthSkeleton: FC = () => {
    return (
        <div className="flex items-center gap-4 justify-between w-full rounded-2xl bg-white p-6 shadow-sm">
            <div className="space-y-2">
                <Skeleton className="h-6 w-32"/>
                <Skeleton className="h-4 w-48"/>
            </div>
            <Skeleton className="size-16 rounded-full"/>
        </div>
    )
}