'use client';

import { Ingredient } from "@/entities/ingredient";
import { Scan, ScanType } from "@/entities/scan";
import { ADI } from "@/features/scan-result/ui/ADI";
import { Allergens } from "@/features/scan-result/ui/Allergens";
import { Composition } from "@/features/scan-result/ui/Composition";
import { Ingredients } from "@/features/scan-result/ui/Ingredients";
import { ProductTags } from "@/features/scan-result/ui/ProductTags";
import { FC, useState } from 'react';
import { FaX, FaXmark } from "react-icons/fa6";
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
                    className="fixed flex flex-col bg-white/80 backdrop-blur-xl rounded-t-4xl bottom-0 left-0 right-0 h-full max-h-[97%] mx-[-1px] z-30"
                >
                    {scan && analysis?.type === ScanType.FOOD &&
                        <div className={twJoin(
                            "px-4 pt-9 flex flex-col max-h-[100vh] overflow-x-hidden",
                            snap === 1 ? "overflow-y-scroll" : "overflow-y-hidden"
                        )}>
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
                                    Анализ основан на данных с сайта <a
                                        href="https://proe.info/ru/additives"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-blue-600 hover:underline"
                                    >
                                        Добавкам.нет
                                    </a> и не является индивидуальной медицинской рекомендацией.
                                </div>

                            </Drawer.Description>
                        </div>
                    }

                    {!scan || analysis?.type !== ScanType.FOOD &&
                        <div className="">
                            Пока анализ этого продукта не поддерживается.
                        </div>
                    }
                </Drawer.Content>
            </Drawer.Portal>
        </Drawer.Root>
    );

    return (
        <Drawer.Root
            open={isScanResultOpen}
            onClose={close}
            // onOpenChange={(open) => !open && close()}
            snapPoints={snapPoints}
            activeSnapPoint={snap}
            setActiveSnapPoint={setSnap}
            fadeFromIndex={0}
            autoFocus
        >
            {scan && analysis?.type === ScanType.FOOD &&
                <Drawer.Portal>
                    <Drawer.Overlay className="fixed inset-0 bg-black/40 z-30"/>
                    <Drawer.Content
                        className="fixed flex flex-col bg-white/80 backdrop-blur-xl rounded-t-4xl bottom-0 left-0 right-0 h-full max-h-[97%] mx-[-1px] z-30"
                    >
                        <div className={twJoin(
                            "p-4 pt-9 flex flex-col gap-4 max-h-[100vh]",
                            snap === 1 ? "overflow-y-scroll" : "overflow-y-hidden"
                        )}>
                            {/* Handle for dragging */}
                            <div
                                className="w-12 h-1.5 bg-gray-    400 rounded-full absolute top-4 left-1/2 -translate-x-1/2"/>

                            {/* Close button */}
                            <button
                                onClick={close}
                                className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100"
                                aria-label="Close drawer"
                            >
                                <FaX size={24}/>
                            </button>

                            {/* Scan Details */}
                            <div className="px-4 pb-4">
                                <Drawer.Title asChild>
                                    <h1 className="text-2xl font-bold mb-2">{scan?.name}</h1>
                                </Drawer.Title>

                                {/* Composition */}
                                {scan?.composition && (
                                    <section className="mb-4">
                                        <h2 className="text-lg font-semibold mb-2">Composition</h2>
                                        <p className="text-gray-700">{scan?.composition}</p>
                                    </section>
                                )}

                                {/* Analysis Summary */}
                                {analysis && (
                                    <Drawer.Description asChild>

                                        <section className="mb-4">
                                            <h2 className="text-lg font-semibold mb-2">Analysis</h2>
                                            <div className="grid grid-cols-2 gap-2 text-sm">
                                                <div>
                                                <span
                                                    className="font-medium">Health Index:</span> {analysis.healthIndex}
                                                </div>
                                                <div>
                                                <span
                                                    className="font-medium">Additives Danger:</span> {analysis.additivesDangerIndex}
                                                </div>
                                                <div>
                                                <span
                                                    className="font-medium">Contains Sugar:</span> {analysis.hasSugar ? 'Yes' : 'No'}
                                                </div>
                                                <div>
                                                <span
                                                    className="font-medium">Contains Coloring:</span> {analysis.hasColoring ? 'Yes' : 'No'}
                                                </div>
                                                <div>
                                                <span
                                                    className="font-medium">Contains Flavors:</span> {analysis.hasFlavors ? 'Yes' : 'No'}
                                                </div>
                                                <div>
                                                <span
                                                    className="font-medium">Contains Preservatives:</span> {analysis.hasPreservatives ? 'Yes' : 'No'}
                                                </div>
                                                {analysis.allergens.length > 0 && (
                                                    <div className="col-span-2">
                                                    <span
                                                        className="font-medium">Allergens:</span> {analysis.allergens.join(', ')}
                                                    </div>
                                                )}
                                            </div>
                                        </section>
                                    </Drawer.Description>
                                )}

                                {/* Ingredients */}
                                {analysis?.ingredients && analysis.ingredients.length > 0 && (
                                    <section>
                                        <h2 className="text-lg font-semibold mb-2">Ingredients</h2>
                                        <div className="space-y-4">
                                            {analysis.ingredients.map((ingredient: Ingredient, i) => (
                                                <div key={ingredient.code + ingredient.name + i}
                                                     className="border-b pb-2">
                                                    <div className="flex justify-between items-center">
                                                        <h3 className="font-medium">{ingredient.name}</h3>
                                                        <span className={`text-sm px-2 py-1 rounded ${
                                                            ingredient.danger === -1 ? 'bg-gray-200' :
                                                                ingredient.danger <= 2 ? 'bg-Green-200' :
                                                                    ingredient.danger <= 3 ? 'bg-Yellow-200' :
                                                                        'bg-Red-200'
                                                        }`}>
                                Danger: {ingredient.danger === -1 ? 'Unknown' : ingredient.danger}
                              </span>
                                                    </div>
                                                    {ingredient.code && ingredient.code !== '???' && (
                                                        <p className="text-sm text-gray-600">Code: {ingredient.code}</p>
                                                    )}
                                                    {ingredient.categories && Array.isArray(ingredient.categories) && (
                                                        <p className="text-sm text-gray-600">
                                                            Categories: {ingredient.categories.join(', ')}
                                                        </p>
                                                    )}
                                                    {ingredient.healthHarm && ingredient.healthHarm !== 'Нет данных' && (
                                                        <p className="text-sm text-red-600">
                                                            Health Harm: {ingredient.healthHarm}
                                                        </p>
                                                    )}
                                                    {ingredient.description && ingredient.description !== 'Нет данных' && (
                                                        <p className="text-sm text-gray-700 mt-1">
                                                            {ingredient.description}
                                                        </p>
                                                    )}
                                                    {ingredient.referenceUrl && (
                                                        <a
                                                            href={ingredient.referenceUrl}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="text-sm text-blue-600 hover:underline"
                                                        >
                                                            More Info
                                                        </a>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    </section>
                                )}
                            </div>
                        </div>
                    </Drawer.Content>
                </Drawer.Portal>
            }
        </Drawer.Root>
    );
}