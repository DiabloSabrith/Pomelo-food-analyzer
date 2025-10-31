'use client';

import AppQrCode from "@/pages/home/assets/app-qr-code.svg";
import { ROUTES, siteUrl } from "@/shared/consts";
import { checkIsMobile } from "@/shared/lib/adaptability";
import { GreenButton, WhiteButton } from "@/shared/ui/buttons";
import { Button } from "@heroui/button";
import { Card, CardBody } from "@heroui/card";
import { Modal, ModalContent } from "@heroui/modal";
import { useDisclosure } from "@heroui/react";
import Link from "next/link";
import React, { FC, useEffect, useState } from 'react';

export const CtaButton: FC = () => {
    const [isMobile, setIsMobile] = useState(true);
    const { isOpen, onOpen, onClose } = useDisclosure();

    useEffect(() => {
        setIsMobile(checkIsMobile());
    }, []);

    // Mobile button (Link to scanner)
    if (isMobile) return (
        <WhiteButton
            size="lg"
            className="w-full"
            as={Link}
            color="default"
            href={ROUTES.SCANNER}
        >
            Сканировать
        </WhiteButton>
    );

    // Desktop button (Open modal with QR)
    return (
        <>
            <WhiteButton
                size="lg"
                className="w-full"
                onPress={onOpen}
            >
                Открыть на телефоне
            </WhiteButton>

            {/*  Modal with QR  */}
            <Modal size="md"  isOpen={isOpen} onClose={onClose}>
                <ModalContent className="rounded-3xl w-max">
                    <Card className="w-full h-full pt-5 pb-5 px-5">
                        <CardBody className="flex items-center leading-6 p-0">
                            <h4 className="text-4xl font-onest text-title-black text-center font-extrabold">
                                Pomelo на телефоне
                            </h4>

                            <AppQrCode className="size-80 mt-5"/>

                            <p className="text-sm text-muted mt-1 text-center">
                                {siteUrl}
                            </p>

                            <p className="text-subtitle-black mt-5 text-center leading-snug text-pretty font-medium">
                                Отсканируйте QR-код, чтобы открыть приложение на телефоне,
                                так им будет удобнее пользоваться
                            </p>
                        </CardBody>

                        <GreenButton
                            className="relative mt-7 shadow-sm"
                            size="lg"
                            href={ROUTES.SCANNER}
                            as={Link}
                        >
                            Открыть здесь
                        </GreenButton>
                    </Card>
                </ModalContent>
            </Modal>
        </>
    );
}