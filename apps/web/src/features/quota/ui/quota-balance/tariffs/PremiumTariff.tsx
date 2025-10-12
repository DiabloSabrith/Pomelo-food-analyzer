'use client';

import { Quota } from "@app/interfaces";
import { FC } from 'react';
import { IoCheckmarkCircle, IoFlash, IoInfinite, IoSparkles } from "react-icons/io5";

interface PremiumTariffProps {
    quota: Quota;
}

export const PremiumTariff: FC<PremiumTariffProps> = ({ quota }) => {
    return (
        <div className="px-1.5 py-4">
            <div className="mb-6">
                <div className="flex items-center gap-2 mb-2">
                    <IoSparkles className="text-yellow-400" size={24}/>
                    <h1 className="text-2xl font-bold bg-gradient-to-r from-yellow-400 via-orange-400 to-pink-400 bg-clip-text text-transparent">
                        Pomelo Plus
                    </h1>
                </div>
                <p className="text-gray-300 text-sm">
                    Вам доступны возможности платформы без ограничений!
                </p>
            </div>

            <div
                className="bg-gradient-to-br from-yellow-500/10 via-orange-500/10 to-pink-500/10 rounded-2xl p-4 mb-4 border border-yellow-500/20"
            >
                <div className="space-y-3">
                    <div className="flex items-start gap-3 text-sm">
                        <IoInfinite className="text-yellow-400 mt-0.5 flex-shrink-0" size={20}/>
                        <span className="text-white font-medium">Безлимитные сканирования</span>
                    </div>
                    <div className="flex items-start gap-3 text-sm">
                        <IoSparkles className="text-yellow-400 mt-0.5 flex-shrink-0" size={20}/>
                        <span className="text-white font-medium">ИИ Анализ</span>
                    </div>
                    <div className="flex items-start gap-3 text-sm">
                        <IoFlash className="text-yellow-400 mt-0.5 flex-shrink-0" size={20}/>
                        <span className="text-white font-medium">Ускоренное сканирование</span>
                    </div>
                    <div className="flex items-start gap-3 text-sm">
                        <IoCheckmarkCircle className="text-yellow-400 mt-0.5 flex-shrink-0" size={20}/>
                        <span className="text-white font-medium">Детальная настройка диеты</span>
                    </div>
                </div>
            </div>

            <p className="text-xs text-gray-300 text-center mt-4">
                Подписка активна
            </p>
        </div>
    );
};

