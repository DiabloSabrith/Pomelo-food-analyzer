import { AiAnalysis } from "@/entities/scan/ui/widgets/ai-analysis-widget/AiAnalysis";
import { Login } from "./Login";
import { Unavailable } from "./Unavailable";
import React, { FC, PropsWithChildren} from 'react';
import { useAuthStore } from "@/entities/auth";

type AIAnalysisProps = PropsWithChildren<{
    aiAnalysis: string | null;
    aiAnalysisAvailable: boolean;
}>;

export const AiAnalysisWidget: FC<AIAnalysisProps> = ({ aiAnalysis, aiAnalysisAvailable }) => {
    const { user } = useAuthStore();

    if (!user) return <Login />

    // TODO: temporary hide Ai Analysis
    if (!aiAnalysis || !aiAnalysisAvailable)
        return null;
        // return <Unavailable />

    return <AiAnalysis text={aiAnalysis} />
};