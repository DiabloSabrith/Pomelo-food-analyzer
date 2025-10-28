import { Button } from "@heroui/button";
import { Card, CardBody } from "@heroui/card";
import Image from "next/image";
import Link from "next/link";
import React, { FC, ReactNode } from 'react';

import warningIcon from './warning.png';

type ErrorModalProps = {
    children?: ReactNode;
    icon?: ReactNode;
    title: string;
    message?: string;
    buttonText?: string;
    onPress?: () => void;
    href?: string;
}

export const ErrorCard: FC<ErrorModalProps> = ({
    children,
    icon,
    title,
    message,
    buttonText,
    onPress,
    href
}) => {
    return (
        <Card className="w-full py-2 px-2 max-w-xs rounded-3xl">
            <CardBody className="flex items-center leading-6">
                <Image
                    src={warningIcon}
                    alt="Error Icon"
                    width={50}
                    height={50}
                />

                <h4 className="text-primary-coral text-center font-extrabold text-base mt-4">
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