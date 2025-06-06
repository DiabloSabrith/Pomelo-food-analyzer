import React, { FC, memo } from 'react';

type IngredientDangerProps = {
    danger: number;
}

export const IngredientDanger: FC<IngredientDangerProps> = memo(({
    danger
}) => {

    // Define color classes based on danger level
    const getColorClass = (index: number) => {
        if (danger === -1) return 'bg-black/10'; // Special color for -1
        if (index >= danger) return 'bg-[#d9f5cf]'; // Unfilled rectangles
        switch (danger) {
            case 0:
                return 'bg-[#d9f5cf]';
            case 1:
                return 'bg-[#209e20]';
            case 2:
                return 'bg-[#9cba25]';
            case 3:
                return 'bg-[#f9cb0e]';
            case 4:
                return 'bg-[#f6882f]';
            case 5:
                return 'bg-[#f45540]';
            default:
                return 'bg-gray-200';
        }
    };

    return (
        <div className="flex flex-col items-end gap-0.5">
            <div className="uppercase text-xs font-semibold font-sans w-max">
                Опасность
            </div>

            <div className="flex gap-1 flex-row mr-0.5">
                {[...Array(5)].map((_, index) => (
                    <div
                        key={index}
                        className={`w-4 h-2 rounded-xs shadow-small ${getColorClass(index)}`}
                    ></div>
                ))}
            </div>
        </div>
    );
});