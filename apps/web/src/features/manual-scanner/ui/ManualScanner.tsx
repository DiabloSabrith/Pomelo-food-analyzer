import { useManualScannerDeps } from "@/features/manual-scanner/deps";
import { useScannerButton } from "@/features/manual-scanner/lib/use-scanner-button";
import { CompositionInput } from "@/features/manual-scanner/ui/CompositionInput";
import { PasteFromClipboard } from "@/features/manual-scanner/ui/PasteFromClipboard";
import { Header } from "@/shared/ui/layout/Header";
import { Card, CardBody, CardHeader } from "@heroui/card";
import { Spacer } from "@heroui/react";
import { observer } from "mobx-react-lite";
import Image from "next/image";
import React, { FC } from 'react';

import manualScannerIcon from "../assets/manual-scanner-green.png";

export const ManualScanner: FC = observer(() => {

    // const {} = useManualScannerDeps();

    useScannerButton();

    return (
        <div
            className="w-full h-full flex-center z-0 px-3 pt-21 pb-[180px]"
        >
            <Header />

            <Card
                shadow="lg"
                className="w-full max-w-sm h-max rounded-3xl z-0 mb-5"
            >
                <CardHeader className="pt-4 pb-2 px-4 flex-row justify-between items-start">

                    <div className="flex-col items-start gap-6">
                        <h1
                            className="text-2xl text-primary-dark font-bold font-sans"
                        >
                            Анализ состава
                        </h1>

                        <p className="text-default-500 text-sm mt-2">
                            Скопируйте текст состава <br/>
                            и вставьте в поле ниже
                        </p>
                    </div>

                    <Image
                        src={manualScannerIcon}
                        alt=""
                        className="size-24 -m-1"
                    />
                </CardHeader>

                <CardBody
                    className="flex-center flex-col max-"
                >

                    <CompositionInput/>

                    <Spacer y={3}/>

                    <PasteFromClipboard/>

                </CardBody>
            </Card>
        </div>
    );
});