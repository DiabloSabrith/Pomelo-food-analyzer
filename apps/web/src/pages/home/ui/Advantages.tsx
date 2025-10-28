
import { NextPage } from "next";
import React from "react";

import IDoc from "../assets/icons/DocIcon.svg";
import IGraph from "../assets/icons/GraphIcon.svg";
import IInput from "../assets/icons/InputIcon.svg";
import IWarning from "../assets/icons/WarningIcon.svg";

export const Advantages: NextPage = ({}) => {
    return (
        <div className="container-pc flex flex-col gap-6 px-4">
            <p className="text-muted text-sm w-full">Преймущества Pomelo</p>
            <h2 className="text-title-black text-pretty text-[28px]/8 font-bold w-full">Анализ основан <br/>на точных алгоритмах <br/>и большой научной базе данных добавок</h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 w-full items-stretch">
                <li className="flex flex-col gap-10 p-4 items-start bg-primary-action rounded-3xl w-full shadow-md">
                    <IDoc/>
                    <div>
                        <h4 className="text-title-black text-base font-bold mb-3.5 text-pretty">Находит и объясняет опасные Е-добавки</h4>
                        <p className="text-subtitle-black text-sm font-regular text-pretty">Не все E-добавки опаcны! Узнайте вред и пользу загадочных пищевых добавок</p>
                    </div>
                </li>
                <li className="flex flex-col gap-10 p-4 items-start bg-primary-action rounded-3xl w-full shadow-md">
                    <IGraph/>
                    <div>
                        <h4 className="text-title-black text-base font-bold mb-3.5 text-pretty">Оценивает и показывает индекс вредности</h4>
                        <p className="text-subtitle-black text-sm font-regular text-pretty">Понятная оценка качества продукта</p>
                    </div>
                </li>
                <li className="flex flex-col gap-10 p-4 items-start bg-primary-action rounded-3xl w-full shadow-md">
                    <IInput/>
                    <div>
                        <h4 className="text-title-black text-base font-bold mb-3.5 text-pretty">Дополнительный ИИ Анализ</h4>
                        <p className="text-subtitle-black text-sm font-regular text-pretty">Искусственный интеллект даст дополнительные рекомендации, например, суточную норму</p>
                    </div>
                </li>
                <li className="flex flex-col gap-10 p-4 items-start bg-primary-action rounded-3xl w-full shadow-md">
                    <IWarning/>
                    <div>
                        <h4 className="text-title-black text-base font-bold mb-3.5 text-pretty">Предупреждение об аллергенах</h4>
                        <p className="text-subtitle-black text-sm font-regular text-pretty">Настройте список продуктов, которые вам нельзя употреблять</p>
                    </div>
                </li>

            </ul>
        </div>
    );
};
