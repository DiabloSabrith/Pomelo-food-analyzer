import { Chip } from "@heroui/chip";
import React, {memo, FC} from 'react';
import { twJoin } from "tailwind-merge";

type AllergensProps = {
    allergens: string[];
}

export const Allergens: FC<AllergensProps> = memo(({
    allergens
}) => {


    return (
        <div className="">
            <h2 className="font-semibold text-lg">
                {allergens.length ? 'Аллергены' : 'Аллергены не обнаружены'}
            </h2>
            <div className="flex flex-wrap gap-2.5 mt-2">
                {allergens.map(allergen => (
                    <Chip
                        key={allergen}
                        variant="shadow"
                        color="warning"
                        className={twJoin(
                            ""
                        )}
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