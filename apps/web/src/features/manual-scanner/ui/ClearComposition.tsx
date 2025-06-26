import { useManualScannerDeps } from "@/features/manual-scanner/deps";
import { GreenButton } from "@/shared/ui/buttons/GreenButton";
import { FC } from 'react';
import { FaXmark } from "react-icons/fa6";

export const ClearComposition: FC = () => {
    const {
              setText,
              setScannerButtonType
          } = useManualScannerDeps();


    return (
        <GreenButton
            onPress={() => {
                setText('');
                setScannerButtonType('enter-text');
            }}
            isIconOnly
            className="shadow-non text-green-accent bg-white"

        >
            <FaXmark />
        </GreenButton>
    );
}