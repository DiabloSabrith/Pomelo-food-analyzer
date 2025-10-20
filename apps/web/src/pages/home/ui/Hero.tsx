import { ROUTES } from "@/shared/consts";
import { GreenButton } from "@/shared/ui/buttons/GreenButton";

import { NextPage } from 'next';
import React from "react";
import Image from "next/image";
import imageHeroBGPC from '../assets/hero-bg-pc.png'
import imageHeroIphone from '../assets/hero-mockup-iphone.png'

import Link from "next/link";
import { Button } from "@heroui/button";



export const Hero: NextPage = ({}) => {
    return (
        <div className="h-screen bg-cover bg-center bg-no-repeat p-4" style={{ backgroundImage: `url(${imageHeroBGPC.src})` }}>
            <div className="wrapper h-full">
                <header>
                    <div className="flex justify-between items-center text-title-white">
                        <Link href={ROUTES.HOME}>
                            <div className="flex gap-2 items-center">
                                <Image src={'/favicon.ico'} alt="Logo" width={50} height={50} />
                                <h1 className="text-4xl font-bold">Pomelo</h1>
                            </div>
                        </Link>
                        <ul className="flex gap-4">
                            <li>
                                <Link href={ROUTES.HOME}>
                                    О приложении
                                </Link>
                            </li>
                            <li>
                                <Link href={ROUTES.HOME}>
                                    Где скачать
                                </Link>
                            </li>
                            <li>
                                <Link href={ROUTES.HOME}>
                                    Связаться с нами
                                </Link>
                            </li>
                        </ul>
                    </div>
                </header>
                <div className="h-full w-full flex items-center justify-center gap-4">
                    <div className="text-title-white gap-4 flex flex-col w-1/2">
                        <p className="2xl:text-sm hidden">Что такое Pomelo?</p>
                        <h1 className="text-3xl font-bold">Приложение для анализа<br/> состава продуктов по фото</h1>
                        <p>Сфотографируйте состав — и получите<br/> подробный анализ всех ингредиентов!</p>
                        <Button
                            variant="flat"
                            size="lg"
                            className="w-60"
                            as={Link}
                            color="primary"
                            href={ROUTES.SCANNER}
                        >
                            Попробовать
                        </Button>
                        <p className="2xl:text-sm hidden">Скоро на App Store и Google Play,<br/> а пока попробуйте веб-версию  </p>
                    </div>
                    <div className="2xl:flex 2xl:justify-center 2xl:items-center 2xl:h-full 2xl:w-1/2 hidden ">
                        <div className="relative h-[350px] w-[350px]">
                            <Image src={imageHeroIphone} alt="Pomelo - приложение для анализа состава продуктов" width={200} className="absolute z-11 bottom-0"/>
                            <Image src={imageHeroIphone} alt="Pomelo - приложение для анализа состава продуктов" width={200} className="absolute z-10 right-0 top-0"/>
                        </div>
                    </div>
                </div>
            </div>


            
        </div>
    );
};