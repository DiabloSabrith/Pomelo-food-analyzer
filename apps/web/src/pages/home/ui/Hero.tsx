import { ROUTES } from "@/shared/consts";
import { GreenButton } from "@/shared/ui/buttons/GreenButton";
import { FaArrowDown } from "react-icons/fa";
import { Link } from "@heroui/link";
import { NextPage } from 'next';
import React from "react";

export const Hero: NextPage = ({}) => {
    return (
        <div className="flex flex-col gap-10 justify-center items-center h-screen">

                <div>
                    <h1 className="font-bold text-5xl text-shadow-md text-shadow-orange-300 text-orange-300 text-center px-10">
                        Анализ состава продуктов
                    </h1>
                    <p className="font-bold text-shadow-md text-gray-500 text-center px-10 mt-5">
                        Поможет выбрать продукты, которые вам будут полезны
                    </p>
                </div>
                <GreenButton
                    as={Link}
                    href={ROUTES.SCANNER}
                    size="lg"
                >
                    Начать сканирование
                </GreenButton>
                <div className="flex flex-col items-center">
                    <p className="mb-2 text-center">Пролетите вниз,<br/> чтобы узнать больше</p>
                    <FaArrowDown className="animate-bounce"/>
                </div>
        </div>
    );
};
