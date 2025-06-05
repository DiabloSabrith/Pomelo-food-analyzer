import { Chip } from "@heroui/chip";
import React, { FC, memo } from 'react';
import { twJoin } from "tailwind-merge";

type ProductTagsProps = {
    hasSugar: boolean;
    hasFlavors: boolean;
    hasPreservatives: boolean;
    hasColoring: boolean;
}

export const ProductTags: FC<ProductTagsProps> = memo(({
    hasSugar,
    hasFlavors,
    hasPreservatives,
    hasColoring,
}) => {

    const tags = [
        {
            label: hasSugar ? "Содержит сахар" : "Без сахара",
            color: hasSugar ? "bg-accent-coral/40" : "bg-lime-500/50",
        },
        {
            label: hasFlavors ? "Ароматизаторы" : "Без ароматизаторов",
            color: hasFlavors ? "bg-accent-coral/40" : "bg-lime-500/50",
         },
        {
            label: hasColoring ? "Красители" : "Без красителей",
            color: hasColoring ? "bg-amber-500/50" : "bg-lime-500/50",
        },
        {
            label: hasPreservatives ? "Содержит консерванты" : "Без консервантов",
            color: hasPreservatives ? "bg-accent-coral/40" : "bg-lime-500/50",
        },
    ];

    return (
        <div className="flex flex-wrap gap-2.5">
            {tags.map(tag => (
                <Chip
                    key={tag.label}
                    variant="shadow"
                    className={twJoin(
                        tag.color,
                        ""
                    )}
                >
                    {tag.label}
                </Chip>
            ))}
        </div>
    );
});