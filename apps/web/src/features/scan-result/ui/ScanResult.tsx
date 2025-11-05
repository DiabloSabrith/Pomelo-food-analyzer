'use client';

import { useQuota } from "@/entities/quota";
import {
    ADI,
    AiAnalysisWidget,
    Allergens,
    Composition,
    Ingredients,
    ProductTags,
    Scan,
    ScanType
} from "@/entities/scan";
import { useDeviceInfo } from "@/shared/lib/adaptability";
import { FC, memo, useState } from 'react';
import { FaXmark } from "react-icons/fa6";
import { twJoin } from "tailwind-merge";
import { Drawer } from 'vaul';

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
    const { isMobile } = useDeviceInfo();
    snapPoints = isMobile ? snapPoints : [1];
    const [snap, setSnap] = useState<number | string | null>(snapPoints[0]);
    const activeSnapPoint = isMobile ? snap : snapPoints[0];

    const analysis = scan?.analysis;
    const aiAnalysis = scan?.aiAnalysis ?? null;

    // Quota permissions
    const { data: quota } = useQuota();
    const showAllIngredients = Boolean(quota?.showAllIngredients);
    const aiAnalysisAvailable = Boolean(quota?.aiAnalysisAvailable);

    return (
        <Drawer.Root
            open={isScanResultOpen}
            onClose={close}
            snapPoints={snapPoints}
            activeSnapPoint={activeSnapPoint}
            setActiveSnapPoint={setSnap}
            fadeFromIndex={0}
            autoFocus
        >
            <Drawer.Portal>
                <Drawer.Overlay className="fixed inset-0 bg-black/40 z-30" />
                <Drawer.Content
                    className="container-mobile fixed flex flex-col bg-white/80 backdrop-blur-xl rounded-t-4xl overflow-hidden bottom-0 left-0 right-0 h-full max-h-[97%] mx-[-1px] z-30"
                >
                    {/* Handle for dragging */}
                    <div
                        className="p-2 w-full absolute left-0 top-0 cursor-grab z-[1]"
                    >
                        <div className="w-24 h-1 bg-[#767676] mx-auto rounded-full"/>
                    </div>

                    {/* Close button */}
                    <button
                        onClick={close}
                        className={twJoin(
                            "absolute top-0 right-0 p-4 rounded-full hover:bg-gray-100 text-[#767676]",
                            "aspect-square cursor-pointer",
                            "transition-opacity duration-400 z-10",
                            activeSnapPoint === 1 ? "opacity-100" : "opacity-0"
                        )}
                        aria-label="Закрыть результат сканирования"
                    >
                        <FaXmark size={28}/>
                    </button>

                    {/* Scan Details */}
                    {scan && analysis?.type === ScanType.FOOD &&
                        <div className={twJoin(
                            "px-3 pt-9 flex flex-col max-h-[100vh] overflow-x-hidden no-scrollbar",
                            activeSnapPoint === 1 ? "overflow-y-scroll" : "overflow-y-hidden"
                        )}>

                            {/* Title */}
                            <Drawer.Title asChild>
                                <h1 className={twJoin(
                                    "relative text-xl font-bold mb-2 text-balance",
                                    "leading-tight shrink-0 transition-all duration-300 overflow-hidden",
                                    activeSnapPoint === 1 ? "max-h-24" : "max-h-7"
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
                                <AiAnalysisWidget
                                    aiAnalysis={aiAnalysis}
                                    aiAnalysisAvailable={aiAnalysisAvailable}
                                />
                            </section>

                            {/* List of ingredients with description */}
                            <section className="mt-4">
                                <Ingredients
                                    ingredients={analysis.ingredients}
                                    showAllIngredients={showAllIngredients}
                                />
                            </section>

                            {/* Composition */}
                            <section className="mt-4 px-2">
                                <Composition composition={scan.composition}/>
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
