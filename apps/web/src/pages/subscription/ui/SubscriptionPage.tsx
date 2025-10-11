'use client'
import { Fullscreen } from "@/shared/ui/fullscreen";
import { CloseButton } from "@/shared/ui/back-button";
import { Button } from "@heroui/button";
import { Card, CardBody } from "@heroui/card";
import { NextPage } from 'next';
import Image from "next/image";
import { useState } from "react";

import icon from '../assets/donut.png';

export const SubscriptionPage: NextPage = ({}) => {
    const [selected, setSelected] = useState("monthly");
    return (
        <Fullscreen>
            <CloseButton />

            <div className="relative flex flex-col items-center justify-between min-h-svh bg-gradient-to-b from-black via-zinc-950 to-zinc-900 text-white overflow-y-auto">
                {/* Подсветка */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(0,255,120,0.2),transparent_70%)] pointer-events-none" />

                {/* Верхний блок */}
                <div className="relative flex flex-col items-center w-full px-6 pt-8">
                    {/* Beta метка */}
                    <div className="absolute top-5 right-5 text-xs font-semibold bg-gradient-to-r from-yellow-400 via-orange-400 to-pink-400 text-black px-3 py-1 rounded-full shadow-md">
                        Beta
                    </div>

                    {/* 3D иллюстрация */}
                    <Image
                        src={icon}
                        alt="Pomelo Plus"
                        width={260}
                        height={260}
                        className="drop-shadow-[0_0_40px_rgba(0,255,150,0.75)] mb-3"
                    />

                    {/* Заголовок */}
                    <h1 className="text-4xl font-bold bg-gradient-to-r from-yellow-400 via-orange-400 to-pink-400 bg-clip-text text-transparent mb-2">
                        Pomelo&nbsp;Plus
                    </h1>
                    <p className="text-sm text-white/70 text-center leading-relaxed max-w-xs mb-6">
                        Ваш персональный AI-аналитик состава продуктов.
                        Безлимитные сканы, нейро-анализ и мгновенные результаты ✨
                    </p>

                    {/* Тариф */}
                    <Card className="w-full max-w-sm bg-white/10 backdrop-blur-md border border-white/10 rounded-3xl shadow-xl mb-5">
                        <CardBody className="px-6 py-5 space-y-4">
                            <div
                                onClick={() => setSelected("monthly")}
                                className={`flex items-center justify-between px-4 py-4 rounded-2xl transition-all border ${
                                    selected === "monthly"
                                        ? "border-green-400 bg-green-400/10"
                                        : "border-white/10 hover:border-green-300/30"
                                }`}
                            >
                                <div className="text-base font-medium">Pomelo&nbsp;Plus</div>
                                <div className="text-right">
                                    <div className="text-sm text-white/50 line-through">299 ₽ / мес</div>
                                    <div className="text-xl font-semibold text-green-400">0 ₽ / мес</div>
                                </div>
                            </div>

                            <p className="text-xs text-white/60 text-center leading-relaxed pt-2">
                                Станьте ранним пользователем Pomelo Plus — оформите подписку и
                                получите все премиум-возможности бесплатно на время бета-теста.
                            </p>
                        </CardBody>
                    </Card>

                    {/* Преимущества */}
                    <div className="flex flex-col items-start w-full max-w-sm gap-3 text-sm text-white/90">
                        <div className="flex items-center gap-3">
                            <span className="text-green-400">✔</span>
                            <span>Безлимитные сканы</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="text-green-400">✔</span>
                            <span>Нейро-анализ состава ✨</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="text-green-400">✔</span>
                            <span>Ускоренное сканирование</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="text-green-400">✔</span>
                            <span>Ранний доступ к новым функциям</span>
                        </div>
                    </div>

                    {/* Отступ перед кнопкой */}
                    <div className="h-36" />
                </div>

                {/* Фиксированная кнопка */}
                <div className="fixed bottom-0 left-0 w-full px-6 pb-6 bg-gradient-to-t from-black via-black/70 to-transparent backdrop-blur-sm">
                    <Button
                        size="lg"
                        fullWidth
                        radius="xl"
                        className="bg-gradient-to-r from-green-400 to-emerald-500 text-black font-semibold py-5 text-base shadow-[0_0_25px_rgba(0,255,150,0.25)]"
                    >
                        Получить Pomelo Plus бесплатно
                    </Button>
                    <p className="text-[10px] text-center text-white/40 mt-3">
                        После завершения бета-теста подписка отключится автоматически.
                    </p>
                </div>
            </div>
        </Fullscreen>
    );
};
