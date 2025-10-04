import { ROUTES } from "@/shared/consts";
import { GreenButton } from "@/shared/ui/buttons/GreenButton";
import { FaArrowDown } from "react-icons/fa";
import { Link } from "@heroui/link";
import { NextPage } from 'next';
import React from "react";
import Image from "next/image";
import image from '../assets/iPhone 15 Pro Max (2).png'

export const Hero: NextPage = ({}) => {
    return (
        <div className="flex flex-col gap-8 justify-center items-center h-screen">

                <div>
                    <Image src={image} alt="on-iphone-image"></Image>
                    <p className="font-bold text-shadow-md text-gray-500 text-center px-10 text-sm">
                        Приложение для анализа состава продуктов по фотографии <br/>этикетки с составом
                    </p>
                </div>
                <GreenButton
                    as={Link}
                    href={ROUTES.SCANNER}
                    size="lg"
                    
                >
                    Начать сканирование
                </GreenButton>
                {/* <div className="flex flex-col items-center">
                    <p className="my-2 text-center text-sm">Узнать больше</p>
                    <FaArrowDown className="animate-bounce"/>
                </div> */}
        </div>
    );
};
