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
};

export const CommonCard: FC<CommonCardProps> = ({
    link,
    title,
    description,
    value,
    icon,
    isLoading,
}) => {

    if (isLoading) return <CardSkeleton/>

    return (

        <Card
            as={Link}
            href={link}
            isPressable
            className={twJoin(
                "relative bg-white hover:shadow-md h-full rounded-3xl w-full",

                // "starting:opacity-0 starting:scale-90 opacity-100 scale-100 transition-all duration-500"
                // "starting:scale-90 scale-100",
                "starting:opacity-0 opacity-100 starting:translate-y-20 translate-y-0 transition-all duration-500",
                // "ending:opacity-0 ending:translate-y-4  starting:translate-y-4",
            )}
        >
            <CardBody>
                <div className="flex flex-col justify-between gap-4 w-full">
                    <div className="flex items-center justify-between w-full">
                        {icon}
                        {value !== undefined && <p className="text-2xl font-bold text-primary-dark">{value}</p>}
                    </div>
                    <div>
                        <h3 className="text-primary-dark font-bold text-lg text-start">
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