import { useRouter } from "next/navigation";
import { AiAnalysisCard } from "./AiAnalysisCard";
import { ROUTES } from "@/shared/consts";
import { GreenButton } from "@/shared/ui/buttons";
import React, { FC } from 'react';

export const Login: FC = () => {
    const router = useRouter();

    return (
        <AiAnalysisCard title="Войдите в аккаунт">
            <div className='flex flex-col w-full'>
                <p>И получите доступ к ИИ Анализу бесплатно!</p>

                <GreenButton className="w-full mt-4" onPress={() => router.push(ROUTES.AUTH_LOGIN)}>
                    Создать аккаунт
                </GreenButton>
            </div>
        </AiAnalysisCard>
    );
}