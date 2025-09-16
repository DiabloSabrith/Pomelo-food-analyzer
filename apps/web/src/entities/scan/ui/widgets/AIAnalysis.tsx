import React, { FC, PropsWithChildren, ReactNode } from 'react';
import aiStar from '../../assets/ai_star.svg';
import Image from 'next/image';

type AIAnalysisProps = PropsWithChildren<{
    title: string;
    children: ReactNode;
}>;

export const AIAnalysis: FC<AIAnalysisProps> = ({ title, children }) => {
    return (
        <div className="bg-white rounded-3xl p-4 shadow-medium">
            <div className="flex items-center gap-2">
                <Image src={aiStar} alt="AI star" width={32} height={32} />
                <h2 className="font-semibold text-lg">
                    {title}
                </h2>
            </div>
            
            <div className="flex flex-wrap gap-2 mt-2 -mx-4 px-4 no-scrollbar">
                {children}
            </div>
        </div>
    );
};