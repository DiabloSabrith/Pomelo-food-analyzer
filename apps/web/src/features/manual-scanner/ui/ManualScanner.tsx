import { useManualScannerDeps } from "@/features/manual-scanner/deps";
import { useScannerButton } from "@/features/manual-scanner/lib/use-scanner-button";
import { ClearComposition } from "@/features/manual-scanner/ui/ClearComposition";
import { CompositionInput } from "@/features/manual-scanner/ui/CompositionInput";
import { PasteFromClipboard } from "@/features/manual-scanner/ui/PasteFromClipboard";
import { Spacer } from "@heroui/react";
import { observer } from "mobx-react-lite";
import React, { FC } from 'react';

export const ManualScanner: FC = observer(() => {

    const {} = useManualScannerDeps();

    useScannerButton();

    return (
        <div
            className="absolute inset-0 flex flex-center flex-col z-0 px-4 pb-[70px]"
        >
            <CompositionInput/>

            <Spacer y={4} />

            <div className="flex gap-2 justify-between w-full">
                <ClearComposition />

                <PasteFromClipboard />
            </div>

        </div>
    );
});