import { Ingredient } from "@app/interfaces";
import { Card, CardBody, CardHeader } from "@heroui/card";
import { Accordion, AccordionItem } from "@heroui/react";
import React, { FC, memo, useState } from 'react';
import { twJoin } from "tailwind-merge";

type IngredientsProps = {
    ingredients: Ingredient[];
}

export const Ingredients: FC<IngredientsProps> = memo(({
    ingredients
}) => {
    const [activeIngredient, setActiveIngredient] = useState<string>('');

    // return (
    //     <Accordion
    //         variant="shadow"
    //     >
    //
    //         {ingredients.map((ingredient) => (
    //             <AccordionItem
    //                 key={ingredient.code + ingredient.name}
    //                 aria-label={ingredient.name}
    //                 title={ingredient.name}
    //             >
    //                 23e123
    //             </AccordionItem>
    //         ))}
    //     </Accordion>
    // );

    return (
        <div>
            <h2 className="font-semibold text-lg">
                {ingredients.length ? 'Добавки' : 'Добавки не обнаружены'}
            </h2>

            {/*<Accordion*/}
            {/*    variant="shadow"*/}
            {/*>*/}
            {/*    {ingredients.map((ingredient) => (*/}
            {/*        <AccordionItem*/}
            {/*            key={ingredient.code + ingredient.name}*/}
            {/*            aria-label={ingredient.name}*/}
            {/*            title={ingredient.name}*/}
            {/*        >*/}
            {/*            23e123*/}
            {/*        </AccordionItem>*/}
            {/*    ))}*/}
            {/*</Accordion>*/}

            <div className="flex flex-col gap-2 mt-2">
                {ingredients.map(ingredient => (
                    <Card
                        isPressable
                        onPress={() => setActiveIngredient(prev => prev === ingredient.code ? '' : ingredient.code)}
                        className="bg-[#8BC249]/12 rounded-3xl"
                    >
                        <CardHeader
                            className={twJoin(
                                "flex flex-row justify-between",
                                activeIngredient === ingredient.code ? "" : ""
                            )}
                        >
                            <h3 className="text-lg font-medium truncate">
                                {ingredient.name}
                            </h3>

                            <div className="shrink-0">
                                Вредность {ingredient.danger} из 5
                            </div>
                        </CardHeader>

                        <CardBody className={twJoin(
                            "transition-all duratio",
                            activeIngredient === ingredient.code ? "h-32 p-4" : "h-0 p-0"
                        )}>
                            Потом доделаю <br/><br/>

                            Описание: <br />
                            {ingredient.description}
                            {/*<div className="flex flex-col col-span-8">*/}
                            {/*     <h1 className="text-xl font-bold text-zinc-800">*/}
                            {/*         {scan.name}*/}
                            {/*     </h1>*/}
                            {/*     <p className="text-default-500 line-clamp-4 leading-tight text-xs">*/}
                            {/*         {scan.composition}*/}
                            {/*     </p>*/}
                            {/*     {scan.analysis?.type === ScanType.FOOD && <p className="text-orange-500">*/}
                            {/*         {scan.analysis.additivesDangerIndex} из 100*/}
                            {/*     </p>}*/}
                            {/* </div>*/}
                        </CardBody>
                    </Card>
                ))}

                {ingredients.length === 0 && (
                    <div className="text-base">
                        Повторите попытку позже, или проверьте состав продукта самостоятельно.
                    </div>
                )}
            </div>
        </div>
    );
});