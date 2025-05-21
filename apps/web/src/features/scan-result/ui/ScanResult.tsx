'use client';

import { useScanResultDeps } from "@/features/scan-result/deps";
import { FC, useState } from 'react';
import { Drawer } from 'vaul';

const snapPoints = [0.5, 1];

export const ScanResult: FC = () => {
    const { scanResult, isScanResultOpen, close } = useScanResultDeps();
    const [snap, setSnap] = useState<number | string | null>(snapPoints[0]);

    const scan = scanResult;
    const analysis = scan?.analysis;

    return (
        <Drawer.Root
            open={isScanResultOpen}
            onOpenChange={(open) => !open && close()}
            snapPoints={snapPoints}
            activeSnapPoint={snap}
            setActiveSnapPoint={setSnap}
        >
            <Drawer.Trigger className="relative flex h-10 flex-shrink-0 items-center justify-center gap-2 overflow-hidden rounded-full bg-white px-4 text-sm font-medium shadow-sm transition-all hover:bg-[#FAFAFA] dark:bg-[#161615] dark:hover:bg-[#1A1A19] dark:text-white">
                Open Drawer
            </Drawer.Trigger>
            <Drawer.Portal >
                <Drawer.Overlay className="fixed inset-0 bg-black/40 z-30" />
                <Drawer.Content className="fixed flex flex-col bg-white border border-gray-200 border-b-none rounded-t-[10px] bottom-0 left-0 right-0 h-full max-h-[97%] mx-[-1px] z-30">
                {/*<Drawer.Content className="bg-gray-100 flex flex-col rounded-t-[10px] mt-24 h-fit fixed bottom-0 left-0 right-0 outline-none">*/}
                    <div className="p-4 bg-white rounded-t-[10px] flex-1">
                        <div className="mx-auto w-12 h-1.5 flex-shrink-0 rounded-full bg-gray-300 mb-8" />
                        <div className="max-w-md mx-auto">
                            <Drawer.Title className="font-medium mb-4 text-gray-900">A controlled drawer.</Drawer.Title>
                            <p className="text-gray-600 mb-2">
                                This means that the drawer no longer manages its own state. Instead, you can control it programmatically
                                from the outside.
                            </p>
                            <p className="text-gray-600 mb-2">
                                But you can still let the drawer help you a bit by passing the `onOpenChange` prop. This way, the drawer
                                will change your open state when the user clicks outside of it, or when they press the escape key for
                                example.
                            </p>
                        </div>
                    </div>
                    <div className="p-4 bg-gray-100 border-t border-gray-200 mt-auto">
                        <div className="flex gap-6 justify-end max-w-md mx-auto">
                            <a
                                className="text-xs text-gray-600 flex items-center gap-0.25"
                                href="https://github.com/emilkowalski/vaul"
                                target="_blank"
                            >
                                GitHub
                                <svg
                                    fill="none"
                                    height="16"
                                    stroke="currentColor"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    viewBox="0 0 24 24"
                                    width="16"
                                    aria-hidden="true"
                                    className="w-3 h-3 ml-1"
                                >
                                    <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"></path>
                                    <path d="M15 3h6v6"></path>
                                    <path d="M10 14L21 3"></path>
                                </svg>
                            </a>
                            <a
                                className="text-xs text-gray-600 flex items-center gap-0.25"
                                href="https://twitter.com/emilkowalski_"
                                target="_blank"
                            >
                                Twitter
                                <svg
                                    fill="none"
                                    height="16"
                                    stroke="currentColor"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    viewBox="0 0 24 24"
                                    width="16"
                                    aria-hidden="true"
                                    className="w-3 h-3 ml-1"
                                >
                                    <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"></path>
                                    <path d="M15 3h6v6"></path>
                                    <path d="M10 14L21 3"></path>
                                </svg>
                            </a>
                        </div>
                    </div>
                </Drawer.Content>
            </Drawer.Portal>
        </Drawer.Root>
    );

    // return (
    //     <Drawer.Root
    //         open={isScanResultOpen}
    //         // onOpenChange={(open) => }
    //         // onClose={close}
    //         snapPoints={[0.5, 1]}
    //         activeSnapPoint={0.5}
    //
    //         // closeThreshold={0.3}
    //     >
    //
    //         <Drawer.Trigger className="fixed top-5 bg-white rounded-full p-5 left-1/2 -translate-x-1/2">Open Drawer</Drawer.Trigger>
    //
    //         {scan && analysis?.type === ScanType.FOOD &&
    //             <Drawer.Portal>
    //                 <Drawer.Overlay className="fixed inset-0 bg-black/40" onClick={close}/>
    //                 <Drawer.Content
    //                     className="fixed bottom-0 left-0 right-0 flex flex-col bg-white rounded-t-[10px] max-h-[100vh]"
    //                 >
    //                     <div className="p-4 flex flex-col gap-4 max-h-[100vh] overflow-auto">
    //                         {/* Handle for dragging */}
    //                         <div className="mx-auto w-12 h-1.5 bg-gray-400 rounded-full"/>
    //
    //                         {/* Close button */}
    //                         <button
    //                             onClick={close}
    //                             className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100"
    //                             aria-label="Close drawer"
    //                         >
    //                             <FaX size={24}/>
    //                         </button>
    //
    //                         {/* Scan Details */}
    //                         <div className="px-4 pb-4">
    //                             <h1 className="text-2xl font-bold mb-2">{scan?.name}</h1>
    //
    //                             {/* Composition */}
    //                             {scan?.composition && (
    //                                 <section className="mb-4">
    //                                     <h2 className="text-lg font-semibold mb-2">Composition</h2>
    //                                     <p className="text-gray-700">{scan?.composition}</p>
    //                                 </section>
    //                             )}
    //
    //                             {/* Analysis Summary */}
    //                             {analysis && (
    //                                 <section className="mb-4">
    //                                     <h2 className="text-lg font-semibold mb-2">Analysis</h2>
    //                                     <div className="grid grid-cols-2 gap-2 text-sm">
    //                                         <div>
    //                                             <span className="font-medium">Health Index:</span> {analysis.healthIndex}
    //                                         </div>
    //                                         <div>
    //                                             <span
    //                                                 className="font-medium">Additives Danger:</span> {analysis.additivesDangerIndex}
    //                                         </div>
    //                                         <div>
    //                                             <span
    //                                                 className="font-medium">Contains Sugar:</span> {analysis.hasSugar ? 'Yes' : 'No'}
    //                                         </div>
    //                                         <div>
    //                                             <span
    //                                                 className="font-medium">Contains Coloring:</span> {analysis.hasColoring ? 'Yes' : 'No'}
    //                                         </div>
    //                                         <div>
    //                                             <span
    //                                                 className="font-medium">Contains Flavors:</span> {analysis.hasFlavors ? 'Yes' : 'No'}
    //                                         </div>
    //                                         <div>
    //                                             <span
    //                                                 className="font-medium">Contains Preservatives:</span> {analysis.hasPreservatives ? 'Yes' : 'No'}
    //                                         </div>
    //                                         {analysis.allergens.length > 0 && (
    //                                             <div className="col-span-2">
    //                                                 <span
    //                                                     className="font-medium">Allergens:</span> {analysis.allergens.join(', ')}
    //                                             </div>
    //                                         )}
    //                                     </div>
    //                                 </section>
    //                             )}
    //
    //                             {/* Ingredients */}
    //                             {analysis?.ingredients && analysis.ingredients.length > 0 && (
    //                                 <section>
    //                                     <h2 className="text-lg font-semibold mb-2">Ingredients</h2>
    //                                     <div className="space-y-4">
    //                                         {analysis.ingredients.map((ingredient: Ingredient, i) => (
    //                                             <div key={ingredient.code + ingredient.name + i} className="border-b pb-2">
    //                                                 <div className="flex justify-between items-center">
    //                                                     <h3 className="font-medium">{ingredient.name}</h3>
    //                                                     <span className={`text-sm px-2 py-1 rounded ${
    //                                                         ingredient.danger === -1 ? 'bg-gray-200' :
    //                                                             ingredient.danger <= 2 ? 'bg-Green-200' :
    //                                                                 ingredient.danger <= 3 ? 'bg-Yellow-200' :
    //                                                                     'bg-Red-200'
    //                                                     }`}>
    //                             Danger: {ingredient.danger === -1 ? 'Unknown' : ingredient.danger}
    //                           </span>
    //                                                 </div>
    //                                                 {ingredient.code && ingredient.code !== '???' && (
    //                                                     <p className="text-sm text-gray-600">Code: {ingredient.code}</p>
    //                                                 )}
    //                                                 {ingredient.categories && Array.isArray(ingredient.categories) && (
    //                                                     <p className="text-sm text-gray-600">
    //                                                         Categories: {ingredient.categories.join(', ')}
    //                                                     </p>
    //                                                 )}
    //                                                 {ingredient.healthHarm && ingredient.healthHarm !== 'Нет данных' && (
    //                                                     <p className="text-sm text-red-600">
    //                                                         Health Harm: {ingredient.healthHarm}
    //                                                     </p>
    //                                                 )}
    //                                                 {ingredient.description && ingredient.description !== 'Нет данных' && (
    //                                                     <p className="text-sm text-gray-700 mt-1">
    //                                                         {ingredient.description}
    //                                                     </p>
    //                                                 )}
    //                                                 {ingredient.referenceUrl && (
    //                                                     <a
    //                                                         href={ingredient.referenceUrl}
    //                                                         target="_blank"
    //                                                         rel="noopener noreferrer"
    //                                                         className="text-sm text-blue-600 hover:underline"
    //                                                     >
    //                                                         More Info
    //                                                     </a>
    //                                                 )}
    //                                             </div>
    //                                         ))}
    //                                     </div>
    //                                 </section>
    //                             )}
    //                         </div>
    //                     </div>
    //                 </Drawer.Content>
    //             </Drawer.Portal>
    //         }
    //     </Drawer.Root>
    // );
}