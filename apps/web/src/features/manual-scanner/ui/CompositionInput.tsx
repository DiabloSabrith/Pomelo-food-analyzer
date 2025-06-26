import { useManualScannerDeps } from "@/features/manual-scanner/deps";
import { Textarea } from "@heroui/input";
import React, { FC } from 'react';

export const CompositionInput: FC = () => {

    const {
              text,
              setText,
              setScannerButtonType,
          } = useManualScannerDeps();

    const handleTextChange = (value: string) => {
        setText(value);
        if (!value) setScannerButtonType('enter-text');
        else setScannerButtonType('scan-text');
    };

    return (
        <Textarea
            className="w-full max-w-sm"
            classNames={{
                // input: 'h-56',
            }}
            isClearable
            minRows={8}

            label="Введите состав:"
            placeholder="E-1337, хрен, соль..."

            value={text}
            onChange={(e) => handleTextChange(e.target.value)}
            onClear={() => handleTextChange('')}
        />
    );
}