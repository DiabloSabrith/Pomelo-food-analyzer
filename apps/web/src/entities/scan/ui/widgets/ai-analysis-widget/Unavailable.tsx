import { GreenButton } from "@/shared/ui/buttons";
import { AiAnalysisCard } from "./AiAnalysisCard";
import React, { FC } from 'react';

export const Unavailable: FC = () => {
    return (
        <AiAnalysisCard title="AI Анализ недоступен">
            <div className="flex flex-col text-center">
                <p>
                    Оформите подписку Pomelo Plus, <br/>
                    и получите доступ к <span className="whitespace-nowrap">рекомендациям от ИИ!</span>
                </p>

                <GreenButton className="w-full mt-4" onPress={() => alert('В разработке')}>
                    Оформить
                </GreenButton>
            </div>

        </AiAnalysisCard>
    );
}