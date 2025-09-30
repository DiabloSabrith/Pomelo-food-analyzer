import { BgBlur } from "@/shared/ui/BgBlur";
import { ErrorCard } from "@/shared/ui/error/ErrorCard";
import { useReachGoalEffect } from "@/shared/yandex-metrika/lib";
import { Button } from "@heroui/button";
import { Link } from "@heroui/link";
import React, { FC } from 'react';

type Props = {
    title: string;
    message: string;
    buttonTitle: string;
    onPress: () => void;
    href?: string;
}

export const ScanError: FC<Props> = ({title, message, buttonTitle, onPress, href}) => {

    useReachGoalEffect('analysis-error', {title, message});

    return (
        <BgBlur className="flex-col">
            <ErrorCard
                title={title}
                message={message}
            />

            {href ? (
                <Link
                    href={href}
                    className="mt-4 rounded-2xl bg-accent-green text-white shadow-sm inline-flex items-center justify-center px-4 py-2 font-medium"
                >
                    {buttonTitle}
                </Link>
            ) : (
                <Button
                    className="mt-4 rounded-2xl bg-accent-green text-white shadow-sm"
                    onPress={onPress}
                >
                    {buttonTitle}
                </Button>
            )}
        </BgBlur>
    );
}