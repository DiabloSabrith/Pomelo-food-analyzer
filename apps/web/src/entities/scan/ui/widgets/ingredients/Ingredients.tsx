'use client';

import { IngredientItem } from "@/entities/scan/ui/widgets/ingredients/IngredientItem";
import { ROUTES } from "@/shared/consts";
import { GreenButton } from "@/shared/ui/buttons";
import { Ingredient } from "@app/interfaces";
import { Link } from "@heroui/link";
import React, { FC, memo, useLayoutEffect, useState } from 'react';
import { twJoin } from "tailwind-merge";

type IngredientsProps = {
    ingredients: Ingredient[];
    showAllIngredients: boolean;
}

export const Ingredients: FC<IngredientsProps> = memo(({
    ingredients,
    showAllIngredients
}) => {
    const [activeIngredient, setActiveIngredient] = useState<string>('');

    // If !showAllIngredients, hide excessive ingredients and define hasMore
    const limit = showAllIngredients ? ingredients.length : 5;
    const hasMore = ingredients.length > limit;

    return (
        <div className="bg-white rounded-3xl py-4 shadow-medium overflow-hidden relative">
            <h2 className="font-semibold text-lg px-4">
                {ingredients.length ? 'Добавки' : 'Добавки не обнаружены'}
            </h2>

            <ul className="flex flex-col mt-2 divide-y-1 divide-gray-700/20">
                {ingredients
                    .slice(0, limit)
                    .map(ingredient => (
                        <IngredientItem
                            isOpen={activeIngredient === ingredient.code}
                            ingredient={ingredient}
                            key={ingredient.code}
                            onClick={() => setActiveIngredient(prev => prev === ingredient.code ? '' : ingredient.code)}
                        />
                    ))
                }

                {ingredients.length === 0 && (
                    <li className="text-base px-4">
                        Повторите попытку позже, или проверьте состав продукта самостоятельно.
                    </li>
                )}
            </ul>

            {hasMore && <div className={twJoin(
                'bg-white shadow-[0_-30px_25px_5px_rgba(255,255,255,1)]',
                'px-4 flex flex-col-reverse z-[1] relative',
            )}>
                <div className="text-center text-pretty flex flex-col gap-2">
                    <div>
                        Войдите в аккаунт, чтобы увидеть полный список ингредиентов
                    </div>

                    <GreenButton href={ROUTES.AUTH_REGISTER} as={Link}>
                        Создать аккаунт
                    </GreenButton>
                </div>
            </div>}
        </div>
    );
});

