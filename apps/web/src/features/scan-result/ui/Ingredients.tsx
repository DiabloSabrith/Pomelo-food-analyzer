import { IngredientDanger } from "@/features/scan-result/ui/IngredientDanger";
import { Ingredient } from "@app/interfaces";
import { Card, CardBody, CardHeader } from "@heroui/card";
import React, { FC, memo, useLayoutEffect, useState } from 'react';
import { twJoin } from "tailwind-merge";

type IngredientsProps = {
    ingredients: Ingredient[];
}

export const IngredientItem: FC<{
    ingredient: Ingredient;
    isOpen: boolean;
    onClick: () => void;
}> = memo(({
    ingredient,
    isOpen,
    onClick,
}) => {
    const [shouldRenderContent, setShouldRenderContent] = useState(isOpen);

    useLayoutEffect(() => {
        if (isOpen) return setShouldRenderContent(true);

        const timer = setTimeout(
            () => setShouldRenderContent(false),
            500
        );

        return () => clearTimeout(timer);
    }, [isOpen]);

    return (
        <li
            className={twJoin(
                "not-last:border-b-1 border-gray-700/20 min-h-11 my-1",
                "transition-all will-change-contents duration-500 ease-in-out overflow-hidden",
                isOpen
                    ? "max-h-[999px]"
                    : "max-h-11",
            )}
        >
            <button
                className={twJoin(
                    "flex flex-row gap-2 justify-between min-h-11 w-full cursor-pointer",
                    isOpen ? "" : ""
                )}
                onClick={onClick}
            >
                <h3 className={twJoin(
                    "text-lg font-medium text-left self-start my-auto",
                    isOpen ? "" : "truncate",
                )}>
                    {ingredient.name}
                </h3>

                <div className="shrink-0 h-11 flex items-center">
                    <IngredientDanger danger={ingredient.danger}/>
                </div>
            </button>

            {shouldRenderContent &&
                <div className={twJoin(
                    "transition-all duratio",
                    // activeIngredient === ingredient.code ? "h-32 p-4" : "h-0 p-0"
                )}>
                    Потом доделаю <br/><br/>

                    Описание: <br/>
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
                </div>
            }
        </li>
    );
});

export const Ingredients: FC<IngredientsProps> = memo(({
    ingredients
}) => {
    const [activeIngredient, setActiveIngredient] = useState<string>('');

    return (
        // <div className="bg-[#8BC249]/12 rounded-3xl p-4 shadow-medium">
        <div className="bg-white rounded-3xl p-4 shadow-medium">
            <h2 className="font-semibold text-lg">
                {ingredients.length ? 'Добавки' : 'Добавки не обнаружены'}
            </h2>

            <ul className="flex flex-col mt-2">
                {ingredients
                    .sort((a, b) => b.danger - a.danger)
                    .map(ingredient => (
                        <IngredientItem
                            isOpen={activeIngredient === ingredient.code}
                            ingredient={ingredient}
                            onClick={() => setActiveIngredient(prev => prev === ingredient.code ? '' : ingredient.code)}
                        />
                    ))
                }

                {ingredients.length === 0 && (
                    <li className="text-base">
                        Повторите попытку позже, или проверьте состав продукта самостоятельно.
                    </li>
                )}
            </ul>
        </div>
    );

    return (
        <div>
            <h2 className="font-semibold text-lg">
                {ingredients.length ? 'Добавки' : 'Добавки не обнаружены'}
            </h2>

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

                            Описание: <br/>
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