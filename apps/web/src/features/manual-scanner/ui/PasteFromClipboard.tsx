import { useManualScannerDeps } from "@/features/manual-scanner/deps";
import { GreenButton } from "@/shared/ui/buttons/GreenButton";
import { FC } from 'react';

export const PasteFromClipboard: FC = () => {
    const {setText} = useManualScannerDeps();


    return (
        <GreenButton
            // className="bg-accent-green"
        >
            Вставить из буфера обмена
        </GreenButton>
    );
}