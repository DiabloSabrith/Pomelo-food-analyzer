import React, { FC, PropsWithChildren, useState, useRef, useLayoutEffect } from 'react';
import Image from 'next/image';
import { twJoin } from "tailwind-merge";
import aiStar from '../../../assets/ai_star.svg';

type AIAnalysisCardProps = PropsWithChildren<{
    title: string;
    isLoading?: boolean;
}>;

export const AiAnalysisCard: FC<AIAnalysisCardProps> = ({ title, isLoading, children }) => {

    return (
        <div className="bg-white rounded-3xl p-4 shadow-medium">
            <div className="flex items-center gap-2">
                <Image
                    src={aiStar}
                    alt=""
                    width={32}
                    height={32}

                    // Rotating star when loading?
                    // className={twJoin(
                    //     "duration-1000 transition-transform rotate-0",
                    //     isLoading && "animate-[spin_1800ms_ease-out_infinite]"
                    // )}
                    // className={twJoin(
                    //     "transition-transform duration-1000 ease-out",
                    //     isLoading ? "animate-spin" : "rotate-0"
                    // )}
                    // style={isLoading ? {
                    //     // animationDuration: '1600ms',
                    //     animationTimingFunction: 'ease-in-out'
                    // } : undefined}
                />

                <h2 className="font-semibold text-lg">
                    {title}
                </h2>
            </div>
            
            <div className="mt-2">
                {children}
            </div>
        </div>
    );
};
