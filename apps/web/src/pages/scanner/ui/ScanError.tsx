import { BgBlur } from "@/shared/ui/BgBlur";
import { ErrorCard } from "@/shared/ui/error/ErrorCard";
import { useReachGoalEffect } from "@/shared/yandex-metrika/lib";
import { Button } from "@heroui/button";
import React, { FC } from 'react';

type Props = {
    title: string;
    message: string;
    buttonTitle: string;
    onPress: () => void;
}

export const ScanError: FC<Props> = ({title, message, buttonTitle, onPress}) => {

    useReachGoalEffect('analysis-error', {title, message});

    return (
        <BgBlur className="flex-col">
            <ErrorCard
                title={title}
                message={message}
            />

            <Button
                className="mt-4 rounded-2xl bg-accent-green text-white shadow-sm"
                onPress={onPress}
            >
                {buttonTitle}
            </Button>
        </BgBlur>
    );
}