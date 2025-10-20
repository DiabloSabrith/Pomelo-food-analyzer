import { Chip, ChipProps } from "@heroui/chip";
import React, { FC, memo } from 'react';
import { twJoin, twMerge } from "tailwind-merge";

type ProductTagsProps = {
    hasSugar: boolean;
    hasFlavors: boolean;
    hasPreservatives: boolean;
    hasColoring: boolean;
} & ChipProps

export const ProductTags: FC<ProductTagsProps> = memo(({
    hasSugar,
    hasFlavors,
    hasPreservatives,
    hasColoring,

    ...chipProps
}) => {

    const tags = [
        {
            label: hasSugar ? "Сахар" : "Без сахара",
            color: hasSugar ? "bg-primary-coral/40" : "bg-lime-500/50",
        },
        {
            label: hasFlavors ? "Ароматизаторы" : "Без ароматизаторов",
            color: hasFlavors ? "bg-primary-coral/40" : "bg-lime-500/50",
         },
        {
            label: hasColoring ? "Красители" : "Без красителей",
            color: hasColoring ? "bg-[#f5a524]" : "bg-lime-500/50",
        },
        {
            label: hasPreservatives ? "Консерванты" : "Без консервантов",
            color: hasPreservatives ? "bg-primary-coral/40" : "bg-lime-500/50",
        },
    ];

    return (
        <div className={twMerge(
            "flex flex-wrap gap-2.5",
            chipProps.className
        )}>
            {tags.map(tag => (
                <Chip
                    key={tag.label}
                    variant="shadow"
                    {...chipProps}

                    className={twMerge(
                        tag.color,
                    )}
                >
                    {tag.label}
                </Chip>
            ))}
        </div>
    );
});