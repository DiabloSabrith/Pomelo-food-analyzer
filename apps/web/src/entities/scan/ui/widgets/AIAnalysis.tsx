{/*import React, { FC, PropsWithChildren, useState, useRef, useLayoutEffect } from 'react';
import aiStar from '../../assets/ai_star.svg';
import Image from 'next/image';
import { useAuthStore } from "@/entities/auth";
import { useRouter } from "next/navigation";
import { ROUTES } from "@/shared/consts";
import { GreenButton } from "@/shared/ui/buttons";
import { FaAngleRight } from "react-icons/fa6";
import { twJoin } from "tailwind-merge";
import { Button } from "@heroui/button";

type AIAnalysisProps = PropsWithChildren<{
    aiAnalysis: string;
}>;

export const AiAnalysisCard: FC<AIAnalysisProps> = ({ aiAnalysis }) => {
    const [isAnalysisVisible, setIsAnalysisVisible] = useState(false);
    const [shouldShowButton, setShouldShowButton] = useState(false);
    const [collapsedHeight, setCollapsedHeight] = useState(0);
    const [fullHeight, setFullHeight] = useState(0);
    const textRef = useRef<HTMLParagraphElement>(null);
    const hiddenTextRef = useRef<HTMLDivElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const { user } = useAuthStore();
    const router = useRouter();

    useLayoutEffect(() => {
        if (!hiddenTextRef.current || !textRef.current || !user || !aiAnalysis) return;

        const measureElement = hiddenTextRef.current;
        
        measureElement.innerHTML = 'M';
        const singleLineHeight = measureElement.offsetHeight;
        
        measureElement.innerHTML = aiAnalysis.replace(/\n/g, '<br>');
        const fullTextHeight = measureElement.offsetHeight;
        
        const lineCount = Math.ceil(fullTextHeight / singleLineHeight);
        
        setShouldShowButton(lineCount > 2);
        
        if (lineCount > 2) {
            const twoLinesHeight = singleLineHeight * 2;
            setCollapsedHeight(twoLinesHeight);
            setFullHeight(fullTextHeight);
        }
        
        measureElement.innerHTML = '';
    }, [aiAnalysis, user]);

    return (
        <div className="bg-white rounded-3xl p-4 shadow-medium">
            <div className="flex items-center gap-2">
                <Image src={aiStar} alt="" width={32} height={32} />
                <h2 className="font-semibold text-lg">
                    {user === null ? "Войдите в аккаунт" : "AI Анализ"}
                </h2>
            </div>
            
            <div className="flex gap-2 mt-2 no-scrollbar">
                {user == null ? (
                    <div className='flex flex-col w-full'>
                        <p>И получите доступ к ИИ Анализу бесплатно!</p>
                        <GreenButton className="w-full mt-4" onPress={() => router.push(ROUTES.AUTH_LOGIN)}>
                            Войти
                        </GreenButton>
                    </div>
                ) : (
                    <div className="flex flex-col items-start w-full">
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

                        <div className="w-full"> 
                            <div 
                                ref={containerRef}
                                className="relative overflow-hidden transition-all duration-300 ease-in-out"
                                style={{
                                    height: shouldShowButton 
                                        ? (isAnalysisVisible ? `${fullHeight}px` : `${collapsedHeight}px`)
                                        : 'auto'
                                }}
                            >
                                <p 
                                    ref={textRef} 
                                    className={twJoin(
                                        "whitespace-pre-wrap transition-opacity duration-300 ease-in-out",
                                        !isAnalysisVisible && shouldShowButton ? "opacity-70" : "opacity-100"
                                    )}
                                >
                                    {aiAnalysis}
                                </p>
                                
                                <div 
                                    className={twJoin(
                                        "absolute bottom-0 left-0 right-0 h-6 bg-gradient-to-t from-white to-transparent pointer-events-none transition-opacity duration-300 ease-in-out",
                                        !isAnalysisVisible && shouldShowButton ? "opacity-100" : "opacity-0"
                                    )}
                                />
                            </div>
                        </div>
                        
                        {shouldShowButton && (
                            <Button 
                                onPress={() => setIsAnalysisVisible(prev => !prev)}
                                radius="full"
                                variant="bordered"
                                className='w-full mt-4 flex flex-row items-center transition-all duration-300'
                            >
                                {isAnalysisVisible ? "Свернуть" : "Развернуть"} 
                                <FaAngleRight 
                                    size={16} 
                                    className={twJoin(
                                        "flex-shrink-0 transition-transform duration-300 ease-in-out",
                                        isAnalysisVisible ? "rotate-270" : "rotate-90"
                                    )}
                                />
                            </Button>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};*/}