import { Chip } from "@heroui/chip";
import React, { FC, memo } from 'react';
import { twJoin } from "tailwind-merge";

type AllergensProps = {
    allergens: string[];
}

export const Allergens: FC<AllergensProps> = memo(({
    allergens
}) => {
    return (
        // <div className="bg-[#8BC249]/12 rounded-3xl p-4 shadow-medium">
        <div className="bg-white rounded-3xl p-4 shadow-medium">
            <h2 className="font-semibold text-lg">
                {allergens.length ? 'Аллергены' : 'Аллергены не обнаружены'}
            </h2>
            <div className="flex flex-wrap gap-2 mt-2 overflow-x-auto -mx-4 px-4 no-scrollbar">
                {allergens.map(allergen => (
                    <Chip
                        key={allergen}
                        variant="dot"
                        color="warning"
                        // className={twJoin(
                        //     "bg-[#f9cd17]"
                        // )}
                    >
                        {allergen}
                    </Chip>
                ))}

                {allergens.length === 0 && (
                    <div className="text-base">
                        Но мы могли ошибиться, проверьте состав продукта самостоятельно.
                    </div>
                )}
            </div>
        </div>
    );
});