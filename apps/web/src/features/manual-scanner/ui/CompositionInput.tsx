import { useManualScannerDeps } from "@/features/manual-scanner/deps";
import { Textarea } from "@heroui/input";
import React, { FC } from 'react';

export const CompositionInput: FC = () => {

    const {
              composition,
              setComposition,
              setScannerButtonType,
          } = useManualScannerDeps();

    const handleCompositionChange = (value: string) => {
        setComposition(value);
        if (!value) setScannerButtonType('enter-text');
        else setScannerButtonType('scan-text');
    };

    return (
        <Textarea
            className="w-full max-w-sm"
            color="default"
            classNames={{
                // input: 'h-56',
            }}
            isClearable
            minRows={8}

            label="Введите состав:"
            placeholder="E-1337, хрен, соль..."

            value={composition}
            onChange={(e) => handleCompositionChange(e.target.value)}
            onClear={() => handleCompositionChange('')}
        />
    );
}