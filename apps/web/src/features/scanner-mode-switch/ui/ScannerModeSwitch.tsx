import { SetState } from "@/shared/lib/react";
import { SquareButton } from "@/shared/ui/buttons/SquareButton";
import { FC } from 'react';
import { FaCamera, FaPen } from "react-icons/fa6";

export type ScannerMode = 'photo' | 'manual';

export const ScannerModeSwitch: FC<{
    scannerMode: ScannerMode,
    setScannerMode: SetState<ScannerMode>,
}> = ({
    scannerMode,
    setScannerMode,
}) => {

    const switchMode = () => {
        setScannerMode(prev => {
           if (prev == 'photo') return 'manual';
           if (prev == 'manual') return 'photo';
           return 'photo';
        });
    }

    if (scannerMode == 'photo')
        return (
            <SquareButton
                ariaLabel="Ручной ввод состава"
                onPress={switchMode}
            >
                <FaPen className="size-7"/>
            </SquareButton>
        );

    if (scannerMode == 'manual')
        return (
            <SquareButton
                ariaLabel="Фоторежим"
                onPress={switchMode}
            >
                <FaCamera className="size-7"/>
            </SquareButton>
        );
}