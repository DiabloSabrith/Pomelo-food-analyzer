import { AiAnalysis } from "@/entities/scan/ui/widgets/ai-analysis-widget/AiAnalysis";
import { Login } from "./Login";
import { Unavailable } from "./Unavailable";
import React, { FC, PropsWithChildren, useEffect } from 'react';
import { useAuthStore } from "@/entities/auth";

type AIAnalysisProps = PropsWithChildren<{
    aiAnalysis: string | null;
    aiAnalysisAvailable: boolean;
}>;

export const AiAnalysisWidget: FC<AIAnalysisProps> = ({ aiAnalysis, aiAnalysisAvailable }) => {
    const { user } = useAuthStore();

    // Togle between null and aiAnalysis to simulate loading state
    // const [text, setText] = React.useState(aiAnalysis);
    // useEffect(() => {
    //     const i = setInterval(() => {
    //         setText(prev => !prev ? "вода природная минеральная столовая питьевая; регулятор кислотности - лимонная кислота; комплексная пищевая добавка Смесь подсластителей (цикламат натрия, аспартам, сахаринат натрия, ацесульфам калия); ароматизатор натуральный Дюшес, консервант - бензоат натрия; комплексная пищевая добавка Раствор красителя Цвет шоколада (краситель: сахарный колер IV, E150d, консерванты: сорбат калия E202, бензоат натрия E211); ароматизатор Сахарный." : null);
    //         // setText(prev => prev === null ? "" : null);
    //     }, 3000);
    //     return () => {clearInterval(i)};
    // }, []);

    if (!user) return <Login />

    if (!aiAnalysisAvailable) return <Unavailable />

    return <AiAnalysis text={aiAnalysis} />
};