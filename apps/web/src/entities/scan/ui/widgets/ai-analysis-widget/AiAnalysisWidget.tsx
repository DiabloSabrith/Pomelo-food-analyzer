import { AiAnalysis } from "@/entities/scan/ui/widgets/ai-analysis-widget/AiAnalysis";
import { Login } from "./Login";
import { Unavailable } from "./Unavailable";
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

export const AiAnalysisWidget: FC<AIAnalysisProps> = ({ aiAnalysis }) => {
    const { user } = useAuthStore();
    return <AiAnalysis text={aiAnalysis} />

    if (!user) return <Login />

    if (!aiAnalysis) return <Unavailable />

    return <AiAnalysis text={aiAnalysis} />
};