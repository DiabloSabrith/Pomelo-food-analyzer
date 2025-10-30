
import { Suptitle } from "@/pages/home/ui/components/Suptitle";
import { Title } from "@/pages/home/ui/components/Title";
import { NextPage } from "next";
import React, { FC, ReactNode } from "react";

import DocumentIcon from "../assets/icons/DocIcon.svg";
import GraphIcon from "../assets/icons/GraphIcon.svg";
import AiAnalysisIcon from "../assets/icons/InputIcon.svg";
import WarningIcon from "../assets/icons/WarningIcon.svg";


const advantagesItems = [
    {
        icon: <DocumentIcon/>,
        title: 'Находит и объясняет опасные Е-добавки',
        description: <>Не все E-добавки опаcны! Узнайте вред и пользу загадочных пищевых добавок</>
    },
    {
        icon: <GraphIcon/>,
        title: 'Оценивает и показывает индекс вредности',
        description: <>Понятная оценка качества продукта</>
    },
    {
        icon: <AiAnalysisIcon/>,
        title: 'Дополнительный ИИ Анализ',
        description: <>Искусственный интеллект даст дополнительные рекомендации, например, суточную норму</>
    },
    {
        icon: <WarningIcon/>,
        title: 'Предупреждение об аллергенах',
        description: <>Настройте список продуктов, которые вам нельзя употреблять</>
    },
];

const AdvantageItem: FC<{item: {icon: ReactNode, title: string, description: ReactNode}}> = ({ item: { icon, title, description } }) => (
    <li className="flex flex-col gap-10 p-6 items-start bg-foreground-white rounded-medium shadow-card-sm">
        {icon}
        <div>
            <h4 className="text-title-black text-base/[1.1] font-semibold mb-3.5 text-pretty">
                {title}
            </h4>
            <p className="text-subtitle-black text-sm/[1.2] text-pretty">
                {description}
            </p>
        </div>
    </li>
);

export const Advantages: NextPage = ({}) => {
    return (
        <div className="md:px-5 px-3 md:mt-20 mt-16">
            <div className="container-pc">
                <Suptitle>Преймущества Pomelo</Suptitle>

                <Title>
                    Анализ основан на точных алгоритмах <br className="md:inline hidden"/> и большой научной базе данных добавок
                </Title>

                <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2.5 w-full items-stretch mt-8">
                    {advantagesItems.map(item => (
                        <AdvantageItem item={item} key={item.title} />
                    ))}
                </ul>
            </div>
        </div>
    );
};
