'use client';

import AppQrCode from "@/pages/home/assets/app-qr-code.svg";
import { OpenOnPhoneButton } from "@/pages/home/ui/components/OpenOnPhoneButton";
import { ROUTES } from "@/shared/consts";
import { checkIsMobile } from "@/shared/lib/adaptability";
import { WhiteButton } from "@/shared/ui/buttons";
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
                    <Card className="w-full h-full p-2">
                        <CardBody className="flex items-center leading-6">
                            <h4 className="text-3xl font-nunito text-primary-green text-center font-extrabold">
                                Pomelo на телефоне
                            </h4>

                            <AppQrCode className="size-80"/>

                            <p className="text-subtitle-black mt-2 text-center leading-snug text-pretty">
                                Отсканируйте QR-код, чтобы открыть приложение на телефоне, так им будет удобнее
                                пользоваться
                            </p>
                        </CardBody>

                        <Button
                            className="relative mt-2 rounded-2xl bg-primary-green text-white shadow-sm"
                            href={ROUTES.SCANNER}
                            as={Link}
                        >
                            Открыть здесь
                        </Button>
                    </Card>
                </ModalContent>
            </Modal>
        </>
    );
}