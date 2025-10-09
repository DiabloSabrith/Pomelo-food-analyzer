import { BgBlur } from "@/shared/ui/BgBlur";
import { ErrorCard } from "@/shared/ui/error/ErrorCard";
import { useReachGoalEffect } from "@/shared/yandex-metrika/lib";
import React, { FC } from 'react';

type Props = {
    title: string;
    message: string;
    buttonText: string;
    onPress: () => void;
    href?: string;
}

export const ScanError: FC<Props> = (props) => {

    useReachGoalEffect('analysis-error', {
        title: props.title,
        message: props.message
    });

    return (
        <BgBlur className="flex-col">
            <ErrorCard
                {...props}
            />
        </BgBlur>
    );
}