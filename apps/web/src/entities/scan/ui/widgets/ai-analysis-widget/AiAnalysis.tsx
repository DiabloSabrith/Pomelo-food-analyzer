'use client'
import { AiAnalysisCard } from "./AiAnalysisCard";
import { Button } from "@heroui/button";
import React, { FC, memo, useLayoutEffect, useRef, useState } from 'react';
import { FaAngleDown, FaAngleRight, FaAngleUp } from "react-icons/fa6";
import { twJoin } from "tailwind-merge";

type Props = {
    text: string;
}

export const AiAnalysis: FC<Props> = memo(({text}) => {
    const [isOpen, setIsOpen] = useState(false);
    const [shouldShowButton, setShouldShowButton] = useState(false);

    const [collapsedHeight, setCollapsedHeight] = useState(0);
    const [fullHeight, setFullHeight] = useState(0);

    const textRef = useRef<HTMLParagraphElement>(null);
    const hiddenTextRef = useRef<HTMLDivElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    useLayoutEffect(() => {
        if (!hiddenTextRef?.current || !textRef.current) return;

        const measureElement = hiddenTextRef.current;

        measureElement.innerHTML = 'M';
        const singleLineHeight = measureElement.offsetHeight;

        measureElement.innerHTML = text.replace(/\n/g, '<br>');
        const fullTextHeight = measureElement.offsetHeight;

        const lineCount = Math.ceil(fullTextHeight / singleLineHeight);

        if (lineCount > 2) {
            const twoLinesHeight = singleLineHeight * 2;
            setCollapsedHeight(twoLinesHeight);
            setFullHeight(fullTextHeight);
            setShouldShowButton(true);
        }

        measureElement.innerHTML = '';
    });

    return (
        <AiAnalysisCard title="AI Анализ">
            <div className="flex flex-col mt-2">
                <div
                    ref={hiddenTextRef}
                    className="absolute opacity-0 pointer-events-none whitespace-pre-wrap"
                    style={{
                        width: textRef.current?.offsetWidth || 'auto',
                        fontSize: 'inherit',
                        fontFamily: 'inherit',
                        lineHeight: 'inherit',
                        padding: 0,
                        margin: 0,
                        border: 0
                    }}
                    aria-hidden="true"
                />

                <div
                    ref={containerRef}
                    className={twJoin(
                        "relative overflow-hidden transition-[height] duration-300 ease-in-out",
                        // isOpen ? 'line-clamp-auto' : 'line-clamp-2'
                    )}
                    style={{
                        height: shouldShowButton
                            ? (isOpen ? `${fullHeight}px` : `${collapsedHeight}px`)
                            : 'auto'
                    }}
                >
                    <p
                        ref={textRef}
                        className="whitespace-pre-wrap"
                    >
                        {text}
                    </p>

                    <div
                        className={twJoin(
                            "absolute bottom-0 left-0 right-0 h-6 bg-gradient-to-t from-white to-transparent pointer-events-none transition-opacity duration-300 ease-in-out",
                            !isOpen ? "opacity-100" : "opacity-0"
                        )}
                    />
                </div>

                {shouldShowButton && <Button
                    onPress={() => setIsOpen(prev => !prev)}
                    radius="full"
                    variant="bordered"
                    className='w-full mt-4 flex items-center'
                >
                    {isOpen ? "Свернуть" : "Развернуть"}

                    <FaAngleDown
                        size={16}
                        className={twJoin(
                            "flex-shrink-0 transition-transform duration-300 ease-in-out",
                            isOpen ? "rotate-180" : "rotate-0"
                        )}
                    />
                </Button>}
            </div>

        </AiAnalysisCard>
    );
});