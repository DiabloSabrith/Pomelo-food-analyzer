import { Button } from "@heroui/button";
import { Card, CardBody } from "@heroui/card";
import Image from "next/image";
import Link from "next/link";
import React, { FC, ReactNode } from 'react';

import successIcon from './success.png';

type SuccessModalProps = {
    children?: ReactNode;
    title: string;
    message?: string;
    buttonText?: string;
    onPress?: () => void;
    href?: string;
}

export const SuccessCard: FC<SuccessModalProps> = ({
    children,
    title,
    message,
    buttonText,
    onPress,
    href
}) => {
    return (
        <Card className="mx-4 w-full py-2 px-2 max-w-xs rounded-3xl m-0">
            <CardBody className="flex items-center leading-6">
                <Image
                    src={successIcon}
                    alt="Success Icon"
                    width={100}
                    height={100}
                />

                <h4 className="text-primary-green text-center font-extrabold text-base mt-4">
                    {title}
                </h4>

                {(children ? 
                    <>
                        {children}
                    </>
                    :
                    <p className="text-[#27272A] mt-1 text-center leading-snug">
                        {message}
                    </p>
                )}
            </CardBody>

            {buttonText &&
                <Button
                    className="mt-2 rounded-2xl bg-primary-green text-white shadow-sm"
                    onPress={onPress}
                    href={href}
                    as={href ? Link : 'button'}
                >
                    {buttonText}
                </Button>
            }
        </Card>
    );
}