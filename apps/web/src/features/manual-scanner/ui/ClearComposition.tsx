import { useManualScannerDeps } from "@/features/manual-scanner/deps";
import { SquareButton } from "@/shared/ui/buttons/SquareButton";
import React, { FC } from 'react';
import { FaXmark } from "react-icons/fa6";

export const ClearComposition: FC = () => {
    const {clearComposition} = useManualScannerDeps();

    return (
        <SquareButton
            ariaLabel="Отмена"
            onPress={clearComposition}
        >
            <FaXmark className="size-10" />
        </SquareButton>
    );
}