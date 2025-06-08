import React, {FC} from 'react';
import {twJoin} from "tailwind-merge";
import {Button} from "@heroui/button";

export const SquareButton: FC<{
    children: React.ReactNode;
    onPress?: () => void;
    disabled?: boolean;
    ariaLabel?: string;
}> = ({ children, ariaLabel, disabled, onPress }) => {
    return (
        <Button
            isIconOnly
            aria-label={ariaLabel}
            className={twJoin(
                "size-14 bg-white disabled:bg-gray-300 shadow-lg/50 text-accent-green rounded-3xl pointer-events-auto",
            )}
            disabled={disabled}
            type="button"
            onPress={onPress}
        >
            {children}
        </Button>
    );
};