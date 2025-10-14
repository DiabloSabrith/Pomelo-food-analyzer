import { Card, CardHeader, Skeleton } from "@heroui/react"

export const CardSkeleton = () => {
    return (
        <Card className="bg-white">
            <CardHeader>
                <div className="flex items-start justify-between gap-4">
                    <div className="space-y-2">
                        <Skeleton>
                            <div className="h-6 w-32"></div>
                        </Skeleton>
                        <Skeleton>
                            <div className="h-4 w-48"></div>
                        </Skeleton>
                    </div>
                    <Skeleton >
                        <div className="size-10 rounded-lg"></div>
                    </Skeleton>
                </div>
            </CardHeader>
            <div className="p-4">
                <Skeleton className="h-10 w-32">
                     <div className="h-10 w-20"></div>
                </Skeleton>
                <Skeleton>
                    <div className="mt-2 h-4 w-32"></div>
                </Skeleton>
            </div>
        </Card>
    )
}