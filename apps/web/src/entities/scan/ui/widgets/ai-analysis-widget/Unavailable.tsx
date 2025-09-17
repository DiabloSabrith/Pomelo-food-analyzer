import { AiAnalysisCard } from "./AiAnalysisCard";
import React, { FC } from 'react';

export const Unavailable: FC = () => {
    return (
        <AiAnalysisCard title="AI Анализ недоступен">
            <div className='flex flex-col w-full'>
                <p>В разработке</p>
                {/*<GreenButton className="w-full mt-4" onPress={() => router.push(ROUTES.AUTH_LOGIN)}>
                    Войти
                </GreenButton>*/}
            </div>

        </AiAnalysisCard>
    );
}