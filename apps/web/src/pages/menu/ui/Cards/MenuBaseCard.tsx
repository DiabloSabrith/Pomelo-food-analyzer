import { Card, CardHeader } from "@heroui/react";
import Link from "next/link";
import { FC } from "react";

interface props {
    id: number,
    title: string,
    description: string,
    icon: FC<{ className?: string }>,
    color: string,
    link: string,
}

export const MenuBaseCard : FC<props> = ({ id, title, description, icon: Icon, color, link }: props) => {
    return (
    <Link href={link} className="no-underline">
            <Card className="bg-white transition-all hover:shadow-md h-full rounded-3xl w-full" isPressable>
                <CardHeader className="h-full">
                    <div className="flex flex-col justify-between gap-4 h-full">
                        <Icon className="size-8 text-accent-green " />
                        <div>
                            <h3 className="text-primary-dark font-bold text-lg text-start">{title}</h3>
                            {description && <p className="text-muted-foreground text-sm text-start">{description}</p>}
                        </div>
                                                
                    </div>
                </CardHeader>
            </Card>
        </Link>
    );
}