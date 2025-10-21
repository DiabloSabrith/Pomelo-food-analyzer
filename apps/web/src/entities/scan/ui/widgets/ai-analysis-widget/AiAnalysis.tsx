'use client'
import { Skeleton } from "@heroui/skeleton";
import { AiAnalysisCard } from "./AiAnalysisCard";
import { Button } from "@heroui/button";
import React, { FC, memo, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { FaAngleDown } from "react-icons/fa6";
import { twJoin } from "tailwind-merge";

type Props = {
    text: string | null;
}

export const AiAnalysis: FC<Props> = memo(({text}) => {
    const [isOpen, setIsOpen] = useState(false);
    const [shouldCollapse, setShouldCollapse] = useState(false);
    const isLoading = text === null;

    const textRef = useRef<HTMLParagraphElement>(null);
    const [collapsedHeight, setCollapsedHeight] = useState(0);
    const [fullHeight, setFullHeight] = useState(0);

    // Calculate height of the text after it is rendered
    // If the text height is more than 2 lines, enable collapse functionality
    useLayoutEffect(() => {
        if (!textRef.current) return;

        const el = textRef.current;
        const lineHeight = parseFloat(getComputedStyle(el).lineHeight);
        const collapsed = lineHeight * 2; // height for 2 lines
        const full = el.scrollHeight;

        setCollapsedHeight(collapsed);
        setFullHeight(full);
        setShouldCollapse(full > collapsed || isLoading);
    }, [text]);

    return (
        <AiAnalysisCard title="AI Анализ" isLoading={isLoading}>
            <div className="flex flex-col mt-2">
                <div
                    className="relative overflow-hidden transition-[height] duration-300 ease-in-out"
                    style={{
                        height: shouldCollapse
                            ? (isOpen ? `${fullHeight}px` : `${collapsedHeight}px`)
                            : 'auto'
                    }}
                >
                    <div className="relative">

                        <div className={twJoin(
                            "pt-0.5 space-y-2 duration-300 transition-opacity absolute inset-0 bg-white",
                            isLoading ? 'opacity-100' : 'opacity-0'
                        )}>
                            <Skeleton className="h-4.5 w-full rounded-lg"/>
                            <Skeleton className="h-4.5 w-full rounded-lg" />
                            <Skeleton className="h-4.5 w-full rounded-lg" />
                        </div>

                        <p ref={textRef}>
                            {text || "Нейросети нечего сказать об этом продукте"}
                        </p>
                    </div>

                    {/* Overlay */}
                    {shouldCollapse && <div
                        className={twJoin(
                            "absolute bottom-0 left-0 right-0 h-6 bg-gradient-to-t from-white to-transparent pointer-events-none transition-opacity duration-300 ease-in-out",
                            !isOpen ? "opacity-100" : "opacity-0"
                        )}
                    />}
                </div>

                {shouldCollapse && <Button
                    onPress={() => setIsOpen(prev => !prev)}
                    radius="full"
                    variant="bordered"
                    className='w-full mt-4 flex items-center'
                    disabled={isLoading}
                    isLoading={isLoading}
                >
                    {
                        isLoading
                            ? <>Размышляет</>
                            : <>{isOpen ? "Свернуть" : "Развернуть"}</>
                    }

                    <FaAngleDown
                        size={16}
                        className={twJoin(
                            "flex-shrink-0 transition-transform duration-300 ease-in-out",
                            isOpen ? "rotate-180" : "rotate-0",
                            isLoading && "hidden"
                        )}
                    />
                </Button>}
            </div>

        </AiAnalysisCard>
    );
});