import { IngredientDanger } from "@/entities/scan";
import { Ingredient } from "@app/interfaces";
import { Chip } from "@heroui/chip";
import { Link } from "@heroui/link";
import React, { FC, memo, useLayoutEffect, useState } from 'react';
import { FaAngleRight } from "react-icons/fa6";
import { RiPoliceBadgeFill } from "react-icons/ri";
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
                "min-h-11 my-1 overflow-hidden",
                "transition-all duration-300 ease-in-out",
                isOpen
                    ? "max-h-[4999px]"
                    : "max-h-11",
            )}
        >
            <div
                role="button"
                className={twJoin(
                    "flex flex-row gap-2 min-h-11 w-full cursor-pointer px-4",
                    isOpen ? "" : ""
                )}
                onClick={onClick}
            >
                <button className="shrink-0 h-11 flex items-center">
                    <FaAngleRight className={twJoin(
                        "transition-transform duration-300",
                        isOpen ? "rotate-90" : "",
                        "text-gray-500",
                    )}/>
                </button>

                <h3 className={twJoin(
                    "text-lg font-medium text-left self-start my-auto leading-snug",
                    isOpen ? "" : "truncate",
                )}>
                    {ingredient.name}
                </h3>

                <div className="shrink-0 h-11 flex items-center ml-auto">
                    <IngredientDanger danger={ingredient.danger}/>
                </div>
            </div>

            {shouldRenderContent &&
                <div className={twJoin(
                    "my-2 flex flex-col gap-2",
                    // activeIngredient === ingredient.code ? "h-32 p-4" : "h-0 p-0"
                )}>
                    {ingredient.danger > -1 && <>
                        {/* Synonyms */}
                        {ingredient.synonyms &&
                            <section className="w-full flex flex-row gap-2 overflow-x-auto no-scrollbar px-4">
                                {ingredient.synonyms.map(synonym => (
                                    <Chip
                                        key={synonym}
                                        color="default"
                                        variant="flat"
                                    >{synonym}</Chip>
                                ))}
                            </section>
                        }

                        {/* Categories */}
                        {ingredient.categories &&
                            <section className="w-full flex flex-row gap-2 overflow-x-auto no-scrollbar px-4">
                                {ingredient.categories.map(category => (
                                    <Chip
                                        key={category}
                                        color="primary"
                                        variant="dot"
                                    >{category}</Chip>
                                ))}
                            </section>
                        }

                        {/* Origins */}
                        {ingredient.origins &&
                            <section className="w-full flex flex-row gap-2 overflow-x-auto no-scrollbar px-4">
                                {ingredient.origins.map(origin => (
                                    <Chip
                                        key={origin}
                                        color="warning"
                                        variant="dot"
                                    >{origin}</Chip>
                                ))}
                            </section>
                        }

                        {/* Description */}
                        <section className="rounded-2xl py-1 px-2 mx-2 bg-gradient-to-br from-black/2 to-black/5">
                            <h3 className="font-semibold text-base text-black">Описание</h3>
                            <p className="text-base text-justify">
                                {ingredient.description}
                            </p>
                        </section>

                        {/* Health Benefit */}
                        <section className="rounded-2xl py-1 px-2 mx-2 bg-gradient-to-br from-white to-accent-lightgreen/10">
                            <h3 className="font-semibold text-base text-accent-green">Польза</h3>
                            <p className="text-base text-justify">
                                {ingredient.healthBenefit}
                            </p>
                        </section>

                        {/* Health harm */}
                        <section className="rounded-2xl py-1 px-2 mx-2 bg-gradient-to-br from-white to-accent-coral/10">
                            <h3 className="font-semibold text-base text-accent-coral">Вред</h3>
                            <p className="text-base text-justify">
                                {ingredient.healthHarm}
                            </p>
                        </section>
                    </>}

                    {/* Unknown ingredient */}
                    {ingredient.danger === -1 && <>
                        <section
                            className="rounded-2xl py-1 px-2 mx-2 bg-gradient-to-br from-white to-blue-500/20 relative overflow-hidden"
                        >
                            <RiPoliceBadgeFill className="absolute -bottom-4 -right-6 size-44 text-blue-500/12"/>

                            <h3 className="font-semibold text-base text-black">
                                Розыскивается
                            </h3>

                            <p className="text-base text-justify mt-1">
                                Мы ничего не знаем об этом ингредиенте, но он может быть опасен для здоровья.
                                <br/>
                                <br/>
                                Если вам известна какая-либо информация об этом ингредиенте, <Link>сообщите её
                                нам</Link>
                            </p>
                        </section>
                    </>}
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
        <div className="bg-white rounded-3xl py-4 shadow-medium">
            <h2 className="font-semibold text-lg px-4">
                {ingredients.length ? 'Добавки' : 'Добавки не обнаружены'}
            </h2>

            <ul className="flex flex-col mt-2 divide-y-1 divide-gray-700/20">
                {ingredients
                    // .sort((a, b) => b.danger - a.danger)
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
        </div>
    );
});