import { Card, CardBody } from "@heroui/react";
import Link from "next/link";
import { twJoin } from "tailwind-merge";
import { CardSkeleton } from "./CardSkeleton";
import { FC, ReactNode } from "react";

type CommonCardProps = {
    link: string;
    title: string;
    description?: string;
    value?: string;
    icon: ReactNode;
    isLoading?: boolean;
    delay?: number;
    onPress?: () => void;
};

export const CommonCard: FC<CommonCardProps> = ({
    link,
    title,
    description,
    value,
    icon,
    isLoading,
    onPress,
}) => {

    if (isLoading) return <CardSkeleton anyAddInfo={value !== undefined} />

    return (

        <Card
            as={Link}
            href={link}
            isPressable
            className="relative bg-white hover:shadow-md h-full rounded-3xl w-full"
            onPress={onPress}
        >
            <CardBody>
                <div className="flex flex-col justify-between gap-4 w-full">
                    <div className="flex items-center justify-between w-full">
                        {icon}
                        {value !== undefined && <p className="text-2xl font-bold text-background-dark">{value}</p>}
                    </div>
                    <div>
                        <h3 className="text-background-dark font-bold text-lg text-start">
                            {title}
                        </h3>

                        {description && <p className="text-muted-foreground text-sm text-start">
                            {description}
                        </p>}
                    </div>
                </div>
            </CardBody>
        </Card>
    )
}