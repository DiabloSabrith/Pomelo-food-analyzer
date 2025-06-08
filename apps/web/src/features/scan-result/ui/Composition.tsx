import React, {memo, FC} from 'react';

type CompositionProps = {
    composition: string | null;
}

export const Composition: FC<CompositionProps> = memo(({
    composition
}) => {
    return (
        <>
            <h2 className="font-semibold text-lg flex">
                {composition
                    ? 'Состав'
                    : <span className="mt-6 mx-auto">Не удалось распознать состав</span>
                }
            </h2>

            <div className="mt-2">
                {composition}
            </div>
        </>
    );
});