import { useManualScannerDeps } from "@/features/manual-scanner/deps";
import { useScannerButton } from "@/features/manual-scanner/lib/use-scanner-button";
import { CompositionInput } from "@/features/manual-scanner/ui/CompositionInput";
import { PasteFromClipboard } from "@/features/manual-scanner/ui/PasteFromClipboard";
import { Logo } from "@/shared/ui/Logo";
import { Card, CardBody, CardHeader } from "@heroui/card";
import { Spacer } from "@heroui/react";
import { observer } from "mobx-react-lite";
import Image from "next/image";
import Link from "next/link";
import React, { FC } from 'react';
import { twJoin } from "tailwind-merge";

import manualScannerIcon from "../assets/manual-scanner.png";

export const ManualScanner: FC = observer(() => {

    const {} = useManualScannerDeps();

    useScannerButton();

    return (
        <div
            className="absolute inset-0 flex flex-center z-0 px-3 pb-[70px]"
        >
            <header className={twJoin(
                "fixed top-0 left-0 right-0 h-18",
                "bg-white shadow-medium rounded-b-3xl",
                "flex items-center",
                "px-2"
            )}>
                <Link href="/" className="flex items-center">
                    <Logo className="size-16"/>

                    <div className="ml-2 text-3xl font-extrabold font-nunito text-accent-green">Pomelo</div>
                </Link>
            </header>

            <Card
                shadow="lg"
                className="w-full max-w-sm rounded-3xl z-0 mb-20"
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