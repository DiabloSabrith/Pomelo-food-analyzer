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
}>;

export const AiAnalysisCard: FC<AIAnalysisCardProps> = ({ title, children }) => {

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
