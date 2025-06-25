import { useManualScannerDeps } from "@/features/manual-scanner/deps";
import { Textarea } from "@heroui/input";
import React, { ChangeEvent, FC } from 'react';

export const CompositionInput: FC = () => {

    const {
              text,
              setText,
              setScannerButtonType,
          } = useManualScannerDeps();

    const handleTextChange = (e: ChangeEvent<HTMLInputElement>) => {
        setText(e.target.value);
        if (!e.target.value) setScannerButtonType('enter-text');
        else setScannerButtonType('scan-text');
    };

    return (
        <Textarea
            className="w-full max-w-sm"
            classNames={{
                
            }}
            label="Состав"
            placeholder="E-1337, хрен, соль..."
            value={text}
            onChange={handleTextChange}
        />
    );
}