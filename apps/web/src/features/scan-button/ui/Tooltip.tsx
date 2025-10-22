import { Tooltip as HeroUITooltip } from "@heroui/tooltip";
import React, { memo, FC, useState, useEffect } from 'react';

type TooltipProps = {
    content: string;
    children: React.ReactNode;
}

export const Tooltip: FC<TooltipProps> = memo(({
    content,
    children
}) => {
    // Delayed opening of the tooltip
    // (to prevent it from wrong positioning on initial render)
    const [isOpen, setIsOpen] = useState(false);
    useEffect(() => {
        const timer = setTimeout(() => {
            setIsOpen(true);
        }, 400);

        return () => {
            clearTimeout(timer);
            setIsOpen(false);
        };
    }, []);

    return (
        <HeroUITooltip
            content={content}
            isOpen={isOpen}
            size="sm"
            shadow="lg"
            showArrow
            offset={16}
            className="text-center"
            delay={2500}
        >
            {children}
        </HeroUITooltip>
    );
});