'use client'
import { Button, ButtonProps } from "@heroui/button";
import { FC } from 'react';
import { twMerge } from "tailwind-merge";

export const GreenButton: FC<ButtonProps> = (props) => {
    return (
        <Button
            variant="shadow"
            color="primary"
            {...props}
            className={twMerge(
                "bg-accent-green shadow-accent-green/50",
                props.className,
            )}
        >
            {props.children}
        </Button>
    );
}