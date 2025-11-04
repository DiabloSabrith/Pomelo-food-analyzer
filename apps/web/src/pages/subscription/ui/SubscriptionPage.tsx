import { BuySubscriptionButton } from "@/features/buy-subscription";
import { Fullscreen } from "@/shared/ui/fullscreen";
import { CloseButton } from "@/shared/ui/back-button";
import { Card, CardBody } from "@heroui/card";
import { Chip } from "@heroui/chip";
import { NextPage } from 'next';
import Image from "next/image";

import icon from '../assets/donut.png';

export const SubscriptionPage: NextPage = ({}) => {
    return (
        <Fullscreen>
            <div className="relative flex flex-col items-center justify-between h-full bg-gradient-to-b from-black via-zinc-950 to-zinc-900 text-white overflow-y-auto">
                <CloseButton className="fixed top-6 left-6 z-10 bg-black/10" />

                {/* Highlight  */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(0,255,120,0.2),transparent_70%)] pointer-events-none" />

                {/* Верхний блок */}
                <div className="relative flex flex-col items-center w-full px-6 pt-8">
                    {/* Beta метка */}
                    <Chip className="fixed top-6 right-6 bg-black/40 text-white">
                        Beta
                    </Chip>

                    {/* 3D Illustration */}
                    <Image
                        src={icon}
                        alt="Pomelo Plus"
                        width={220}
                        height={220}
                        priority
                        className="drop-shadow-[0_0_40px_rgba(0,255,150,0.75)]"
                    />

                    {/* Title */}
                    <h1 className="mt-2 text-4xl font-bold bg-gradient-to-r from-yellow-400 via-orange-400 to-pink-400 bg-clip-text text-transparent">
                        Pomelo&nbsp;Plus
                    </h1>

                    <p className="mt-3 text-sm text-white/70 text-center leading-relaxed mb-5">
                        Следите за своим питанием с Pomelo Plus. <br/>
                        Сканируйте все продукты, которые употребляете
                    </p>

                    {/* Tariff */}
                    <Card className="w-full max-w-sm bg-white/10 backdrop-blur-sm border border-white/10 rounded-3xl shadow-xl">
                        <CardBody className="p-4 space-y-4">
                            <p className="text-xs text-white/60 text-center leading-relaxe">
                                Станьте ранним пользователем Pomelo Plus — оформите подписку и
                                получите все премиум-возможности бесплатно на время бета-теста.
                            </p>

                            <div
                                className="flex items-center justify-between px-4 py-4 rounded-2xl transition-all border border-green-400 bg-green-400/10"
                            >
                                <div className="text-base font-medium text-green-400">Pomelo&nbsp;Plus</div>
                                <div className="text-right">
                                    <div className="text-sm text-white/50 line-through">299 ₽ / мес</div>
                                    <div className="text-xl font-semibold text-green-400">0 ₽ / мес</div>
                                </div>
                            </div>
                        </CardBody>
                    </Card>

                    {/* Features */}
                    <div className="mt-8 flex flex-col items-start w-full max-w-sm gap-3 text-sm text-white/90">
                        <div className="flex items-center gap-3">
                            <span className="text-green-400">✔</span>
                            <span>Безлимитные сканы</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="text-green-400">✔</span>
                            <span>Нейро-анализ состава</span>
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

                    {/* Gap under button */}
                    <div className="h-28" />
                </div>

                {/* Fixed button */}
                <div className="fixed bottom-0 w-full flex flex-col items-center px-6 pb-6 bg-gradient-to-t from-black via-black/70 to-transparent backdrop-blur-sm">
                    <BuySubscriptionButton />
                    <p className="text-[10px] text-center text-pretty text-white/50 mt-3">
                        После завершения бета-теста подписка отключится автоматически.
                    </p>
                </div>
            </div>
        </Fullscreen>
    );
};
