import React, {memo, FC} from 'react';

type CompositionProps = {
    composition: string | null;
}

export const Composition: FC<CompositionProps> = memo(({
    composition
}) => {
    return (
        <>
            <h2 className="font-semibold text-lg">
                {composition ? 'Состав' : 'Не удалось распознать состав'}
            </h2>

            <div className="mt-2">
                {composition}
            </div>
        </>
    );
});