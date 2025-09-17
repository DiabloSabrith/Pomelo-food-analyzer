import React, { FC, PropsWithChildren, useState, useRef, useLayoutEffect } from 'react';
import Image from 'next/image';
import { useAuthStore } from "@/entities/auth";
import { useRouter } from "next/navigation";
import { ROUTES } from "@/shared/consts";
import { GreenButton } from "@/shared/ui/buttons";
import { FaAngleRight } from "react-icons/fa6";
import { twJoin } from "tailwind-merge";
import { Button } from "@heroui/button";
import aiStar from '../../../assets/ai_star.svg';

type AIAnalysisCardProps = PropsWithChildren<{
    title: string;
    hiddenTextRef: React.RefObject<HTMLDivElement> | null;
}>;

export const AiAnalysisCard: FC<AIAnalysisCardProps> = ({ title, children, hiddenTextRef }) => {
    const [isAnalysisVisible, setIsAnalysisVisible] = useState(false);
    const [shouldShowButton, setShouldShowButton] = useState(false);
    const [collapsedHeight, setCollapsedHeight] = useState(0);
    const [fullHeight, setFullHeight] = useState(0);
    const textRef = useRef<HTMLParagraphElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const router = useRouter();

    useLayoutEffect(() => {
        if (!hiddenTextRef?.current || !textRef.current) return;

        const measureElement = hiddenTextRef.current;
        
        measureElement.innerHTML = 'M';
        const singleLineHeight = measureElement.offsetHeight;
        
        //measureElement.innerHTML = aiAnalysis.replace(/\n/g, '<br>');
        const fullTextHeight = measureElement.offsetHeight;
        
        const lineCount = Math.ceil(fullTextHeight / singleLineHeight);
        
        setShouldShowButton(lineCount > 2);
        
        if (lineCount > 2) {
            const twoLinesHeight = singleLineHeight * 2;
            setCollapsedHeight(twoLinesHeight);
            setFullHeight(fullTextHeight);
        }
        
        measureElement.innerHTML = '';
    });

    return (
        <div className="bg-white rounded-3xl p-4 shadow-medium">
            <div className="flex items-center gap-2">
                <Image src={aiStar} alt="" width={32} height={32} />
                <h2 className="font-semibold text-lg">
                    {title}
                </h2>
            </div>
            
            <div className="flex gap-2 mt-2 no-scrollbar">
                {children}
            </div>
        </div>
    );
};
