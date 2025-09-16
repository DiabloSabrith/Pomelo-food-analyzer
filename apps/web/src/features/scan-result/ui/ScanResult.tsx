'use client';

import { ADI, Allergens, AIAnalysis, Composition, Ingredients, ProductTags, Scan, ScanType } from "@/entities/scan";
import { FC, memo, useState } from 'react';
import { FaXmark } from "react-icons/fa6";
import { twJoin } from "tailwind-merge";
import { Drawer } from 'vaul';
import { useAuthStore } from "@/entities/auth";
import { GreenButton } from "@/shared/ui/buttons";
import { useRouter } from "next/navigation";
import { ROUTES } from "@/shared/consts";
import aiStar from '../assets/ai_star.svg'
import { FaAngleRight } from "react-icons/fa6";

const defaultSnapPoints = [0.5, 1];

export type ScanResultProps = {
    scan: Scan | null;
    isScanResultOpen: boolean,
    close: () => void;
    snapPoints?: (number | string)[];
};

export const ScanResult: FC<ScanResultProps> = memo(({
    scan,
    isScanResultOpen,
    close,
    snapPoints = defaultSnapPoints,
}) => {
    const [snap, setSnap] = useState<number | string | null>(snapPoints[0]);
    const [isAnalysisVisible, setIsAnalysisVisible] = useState(false);
    const analysis = scan?.analysis;
    const aiAnalysis = scan?.aiAnalysis as string;

    const { user } = useAuthStore();

    const router = useRouter();
    

    return (
        <Drawer.Root
            open={isScanResultOpen}
            onClose={() => {
                close();
            }}
            snapPoints={snapPoints}
            activeSnapPoint={snap}
            setActiveSnapPoint={setSnap}
            fadeFromIndex={0}
            autoFocus
        >
            <Drawer.Portal>
                <Drawer.Overlay className="fixed inset-0 bg-black/40 z-30 transition-all"/>
                <Drawer.Content
                    className="fixed flex flex-col bg-white/80 backdrop-blur-xl rounded-t-4xl overflow-hidden bottom-0 left-0 right-0 h-full max-h-[97%] mx-[-1px] z-30"
                >
                    {/* Handle for dragging */}
                    <div
                        className="p-2 w-full absolute left-0 top-0 cursor-grab"
                    >
                        <div className="w-24 h-1 bg-[#767676] mx-auto rounded-full"/>
                    </div>

                    {/* Close button */}
                    <button
                        onClick={close}
                        className={twJoin(
                            "absolute top-0 right-0 p-4 rounded-full hover:bg-gray-100 text-[#767676]",
                            "aspect-square",
                            "transition-opacity duration-400 z-10",
                            snap === 1 ? "opacity-100" : "opacity-0"
                        )}
                        aria-label="Закрыть анализ"
                    >
                        <FaXmark size={28}/>
                    </button>

                    {/* Scan Details */}
                    {scan && analysis?.type === ScanType.FOOD &&
                        <div className={twJoin(
                            "px-3 pt-9 flex flex-col max-h-[100vh] overflow-x-hidden",
                            snap === 1 ? "overflow-y-scroll" : "overflow-y-hidden"
                        )}>

                            {/* Title */}
                            <Drawer.Title asChild>
                                <h1 className={twJoin(
                                    "relative text-xl font-bold mb-2 text-balance",
                                    "leading-tight shrink-0 transition-all duration-300 overflow-hidden",
                                    snap === 1 ? "max-h-24" : "max-h-7"
                                )}>
                                    <span className={twJoin(
                                        "absolute",
                                        snap === 1 ? "line-clamp-4" : "line-clamp-1"
                                    )}>
                                        {scan?.name || 'Без названия'}
                                    </span>
                                    <span className="opacity-0 line-clamp-4">{scan?.name || 'Без названия'}</span>
                                </h1>
                            </Drawer.Title>

                            {/* Quick information */}
                            <section className="mt-4 flex flex-row gap-4">
                                {/*  Additives Danger Index  */}
                                <ADI ADI={analysis.additivesDangerIndex}/>

                                {/*  Chips with product tags (features)  */}
                                <ProductTags
                                    hasSugar={analysis.hasSugar}
                                    hasFlavors={analysis.hasFlavors}
                                    hasPreservatives={analysis.hasPreservatives}
                                    hasColoring={analysis.hasColoring}
                                    className="self-start"
                                />
                            </section>

                            {/* Allergens list */}
                            <section className="mt-4">
                                <Allergens allergens={analysis.allergens}/>
                            </section>

                            {/* AI Analysis */}
                            <section className="mt-4">
                                <AIAnalysis title={user === null ? "Войдите в аккаунт" : "AI Анализ"}>
                                    {user == null ? (
                                        <>
                                            <p>И получите доступ к ИИ Анализу бесплатно!</p>
                                            <GreenButton className="self-center mx-auto w-full mt-4" onPress={() => router.push(ROUTES.AUTH_LOGIN)}>
                                                Войти
                                            </GreenButton>
                                        </>
                                    ) : (
                                        <div
                                            role="button"
                                            className="flex items-start w-full cursor-pointer"
                                            onClick={() => setIsAnalysisVisible(!isAnalysisVisible)}>
                                            
                                            <FaAngleRight className={twJoin(
                                                "flex-shrink-0 transition-transform duration-300 mr-2 mt-1",
                                                isAnalysisVisible ? "rotate-90" : "",
                                                "text-gray-500",
                                            )}/>

                                            <div className="flex-1 min-w-0"> 
                                                <div className={twJoin(
                                                    "transition-all duration-300 ease-in-out overflow-hidden",
                                                    isAnalysisVisible ? "max-h-96 opacity-100" : "max-h-6 opacity-75"
                                                )}>
                                                    <p>
                                                        {aiAnalysis}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </AIAnalysis>
                            </section>

                            {/* List of ingredients with description */}
                            <section className="mt-4">
                                <Ingredients
                                    ingredients={analysis.ingredients}
                                />
                            </section>

                            {/* Composition */}
                            <section className="mt-4 px-2">
                                <Composition
                                    composition={scan.composition}
                                />
                            </section>

                            {/* Disclaimer */}
                            <Drawer.Description asChild>
                                <div className="mt-8 mb-8 text-sm text-gray-500 text-center">
                                    {'Анализ основан на данных с сайта '}
                                    <a
                                        href="https://proe.info/ru/additives"
                                        target="_blank"
                                        className="text-blue-600 hover:underline"
                                    >Добавкам.нет</a>
                                    {' и не является индивидуальной медицинской рекомендацией.'}
                                </div>
                            </Drawer.Description>
                        </div>
                    }

                    {/* No data */}
                    {!scan || !scan.analysis &&
                        <Drawer.Title asChild>
                            <div className="flex-center w-full h-full text-center px-4">
                                Не удалось проанализировать <br/> состав продукта
                            </div>
                        </Drawer.Title>
                    }

                    {analysis && analysis?.type !== ScanType.FOOD &&
                        <Drawer.Title asChild>
                            <div className="flex-center w-full h-full text-center">
                                Пока анализ этого продукта <br/> не поддерживается.
                            </div>
                        </Drawer.Title>
                    }
                </Drawer.Content>
            </Drawer.Portal>
        </Drawer.Root>
    );
});