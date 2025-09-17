import React, { FC, PropsWithChildren, useState, useRef } from 'react';;
import { useAuthStore } from "@/entities/auth";
import { useRouter } from "next/navigation";
import { ROUTES } from "@/shared/consts";
import { GreenButton } from "@/shared/ui/buttons";
import { FaAngleRight } from "react-icons/fa6";
import { twJoin } from "tailwind-merge";
import { Button } from "@heroui/button";
import { AiAnalysisCard } from './AiAnalysisCard';

type AIAnalysisProps = PropsWithChildren<{
    aiAnalysis: string;
}>;

export const AiAnalysis: FC<AIAnalysisProps> = ({ aiAnalysis }) => {
    const [isAnalysisVisible, setIsAnalysisVisible] = useState(false);
    const [shouldShowButton, setShouldShowButton] = useState(false);
    const [collapsedHeight, setCollapsedHeight] = useState(0);
    const [fullHeight, setFullHeight] = useState(0);
    const textRef = useRef<HTMLParagraphElement>(null);
    const hiddenTextRef = useRef<HTMLDivElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const { user } = useAuthStore();
    const router = useRouter();

    console.log(user);

    if (!user) return (
        <AiAnalysisCard title="Войдите в аккаунт">
            <div className='flex flex-col w-full'>
                <p>И получите доступ к ИИ Анализу бесплатно!</p>
                <GreenButton className="w-full mt-4" onPress={() => router.push(ROUTES.AUTH_LOGIN)}>
                    Войти
                </GreenButton>
            </div>
        </AiAnalysisCard>
    );

    if (!aiAnalysis) return (
        <AiAnalysisCard title="AI Анализ недоступен">
            <div className='flex flex-col w-full'>
                <p>В разработке</p>
                {/*<GreenButton className="w-full mt-4" onPress={() => router.push(ROUTES.AUTH_LOGIN)}>
                    Войти
                </GreenButton>*/}
            </div>

        </AiAnalysisCard>
    );

    return (
        <AiAnalysisCard title="AI Анализ" hiddenTextRef={hiddenTextRef}>
            <div className="flex gap-2 mt-2 no-scrollbar">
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
            </div>

        </AiAnalysisCard>
    )
};