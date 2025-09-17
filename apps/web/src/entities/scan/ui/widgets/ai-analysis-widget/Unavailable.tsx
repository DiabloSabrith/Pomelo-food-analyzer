import { GreenButton } from "@/shared/ui/buttons";
import { AiAnalysisCard } from "./AiAnalysisCard";
import React, { FC } from 'react';

export const Unavailable: FC = () => {
    return (
        <AiAnalysisCard title="AI Анализ недоступен">
            <div className="flex flex-col text-center">
                <p className="mt-2">
                    Оформите подписку Pomelo Plus, <br/>
                    чтобы получить доступ к рекомендациям от ИИ
                </p>

                <GreenButton className="w-full mt-4" onPress={() => alert('В разработке')}>
                    Оформить
                </GreenButton>
            </div>

        </AiAnalysisCard>
    );
}