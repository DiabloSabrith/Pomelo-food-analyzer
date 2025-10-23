import { ROUTES } from "@/shared/consts";
import { GreenButton } from "@/shared/ui/buttons/GreenButton";


import { NextPage } from 'next';
import React from "react";
import Image from "next/image";
import imageHeroBGPC from '../assets/hero-bg-pc.png'
import imageHeroIphone from '../assets/hero-mockup-iphone.png'

import Link from "next/link";
import { Button } from "@heroui/button";
import { Logo } from "./Logo";

export const Hero: NextPage = ({}) => {
    return (
        <div className="md:p-6 p-0 h-screen rounded-3xl">
            <div className="size-full bg-cover bg-center bg-no-repeat rounded-3xl" style={{ backgroundImage: `url(${imageHeroBGPC.src})` }}>
                <div className="wrapper h-full">
                    <header className="p-4">
                        <div className="flex justify-between items-center text-title-white">
                            <Link href={ROUTES.HOME}>
                                <div className="flex gap-2 items-center">
                                    <Logo />
                                    <h1 className="text-4xl font-bold">Pomelo</h1>
                                </div>
                            </Link>
                            <ul className="gap-4 hidden md:flex">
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
                    <div className="h-full items-center justify-center md:gap-4 flex relative md:px-10 md:pb-10 p-0 pb-20">
                        <Image 
                            src={imageHeroIphone} alt="Pomelo - приложение для анализа состава продуктов" 
                            className="absolute z-1 w-1/2 sm:w-1/3 md:hidden"
                        />
                        <div 
                            className="text-title-white md:w-1/2 w-full gap-4 flex-col absolute md:static flex bottom-19
                            z-2 bg-linear-to-b from-transparent to-primary-green from-10% md:to-transparent pb-10 md:pb-0 md:items-center 
                            text-center md:justify-center md:text-left pt-70 md:pt-0 rounded-3xl "
                        >
                            <div className="flex flex-col gap-4 w-full ">
                                <p className="2xl:text-sm hidden md:block">Что такое Pomelo?</p>
                                <h2 className="text-4xl font-bold">Приложение для анализа<br/> состава продуктов по фото</h2>
                                <p>Сфотографируйте состав — и получите<br/> подробный анализ всех ингредиентов!</p>
                                <div className="mx-3 md:mx-0">
                                    <Button
                                        
                                        size="lg"
                                        className="md:w-60 w-full"
                                        as={Link}
                                        color="default"
                                        href={ROUTES.SCANNER}
                                    >
                                        Попробовать
                                    </Button>
                                </div>
                                <p className="text-sm hidden md:block">Скоро на App Store и Google Play,<br/> а пока попробуйте веб-версию  </p>
                            </div>
                        </div>
                        <div className="md:flex md:justify-center md:items-centerh-full md:w-1/2 hidden">
                            <div className="relative h-[350px] w-full">
                                <Image src={imageHeroIphone} alt="Pomelo - приложение для анализа состава продуктов" width={200} className="absolute z-1 right-30 bottom-0 "/>
                                <Image src={imageHeroIphone} alt="Pomelo - приложение для анализа состава продуктов" width={200} className="absolute z-2 right-0 top-0"/>
                            </div>
                        </div>
                        
                    </div>
                </div>
            </div>


            
        </div>
    );
};