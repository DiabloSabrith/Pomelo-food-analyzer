'use client';

import { Scan, ScanType } from "@/entities/scan";
import { ADI } from "@/features/scan-result/ui/ADI";
import { Allergens } from "@/features/scan-result/ui/Allergens";
import { Composition } from "@/features/scan-result/ui/Composition";
import { Ingredients } from "@/features/scan-result/ui/Ingredients";
import { ProductTags } from "@/features/scan-result/ui/ProductTags";
import { FC, useState } from 'react';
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

export const ScanResult: FC<ScanResultProps> = ({
    scan,
    isScanResultOpen,
    close,
    snapPoints = defaultSnapPoints
}) => {
    const [snap, setSnap] = useState<number | string | null>(snapPoints[0]);
    const analysis = scan?.analysis;

    return (
        <Drawer.Root
            open={isScanResultOpen}
            onClose={() => {
                close();
            }}
            // onOpenChange={(open) => !open && setSnap(0)}
            snapPoints={snapPoints}
            activeSnapPoint={snap}
            setActiveSnapPoint={setSnap}
            fadeFromIndex={0}
            autoFocus
        >
            <Drawer.Portal>
                <Drawer.Overlay className="fixed inset-0 bg-black/40 z-30"/>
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
                            "transition-opacity duration-200 z-10",
                            snap === 1 ? "opacity-100" : "opacity-0"
                        )}
                        aria-label="Закрыть анализ"
                    >
                        <FaXmark size={28}/>
                    </button>

                    {scan && analysis?.type === ScanType.FOOD &&
                        <div className={twJoin(
                            "px-3 pt-9 flex flex-col max-h-[100vh] overflow-x-hidden",
                            snap === 1 ? "overflow-y-scroll" : "overflow-y-hidden"
                        )}>
                            {/* Scan Details */}

                            <Drawer.Title asChild>
                                <h1 className={twJoin(
                                    "text-xl font-bold mb-2",
                                    "leading-tight line-clamp-2"
                                )}>
                                    {scan?.name || 'Без названия'}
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
                                />
                            </section>

                            {/* Allergens list */}
                            <section className="mt-4">
                                <Allergens allergens={analysis.allergens}/>
                            </section>

                            {/* List of ingredients with description */}
                            <section className="mt-4">
                                <Ingredients
                                    ingredients={analysis.ingredients}
                                />
                            </section>

                            {/* Composition */}
                            <section className="mt-4">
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

                    {!scan || analysis?.type !== ScanType.FOOD &&
                        <div className="flex-center w-full h-full text-center">
                            Пока анализ этого продукта <br/> не поддерживается.
                        </div>
                    }
                </Drawer.Content>
            </Drawer.Portal>
        </Drawer.Root>
    );
}