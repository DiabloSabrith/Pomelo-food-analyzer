import { ROUTES } from "@/shared/consts";
import { GreenButton } from "@/shared/ui/buttons/GreenButton";

import { NextPage } from 'next';
import React from "react";
import Image from "next/image";
import imageHeroBGPC from '../assets/hero-bg-pc.png'
import imageHeroIphone from '../assets/hero-phones.png'
import imageIphone from '../assets/hero-mockup-iphone.png'

import Link from "next/link";
import { Button } from "@heroui/button";
import { Logo } from "./Logo";

export const Hero: NextPage = ({}) => {
    return (
        <div className="md:p-5 p-0 h-dvh w-screen pb-4 md:pb-0">
            <div className="h-full w-full bg-cover bg-center bg-no-repeat rounded-b-3xl md:rounded-t-3xl" style={{ backgroundImage: `url(${imageHeroBGPC.src})` }}>
                <div className="container-pc h-full">
                    <header className="p-4">
                        <div className="flex justify-between items-center text-white">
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
                    <div className="h-full items-center md:justify-between justify-center md:gap-4 flex relative  md:pb-10 p-0 pb-20 md:px-4 lg:px-0 px-0">
                        <Image 
                            src={imageIphone} alt="Pomelo - приложение для анализа состава продуктов" 
                            className="absolute z-1 h-[80%] w-auto md:hidden"
                        />
                        <div 
                            className="text-white md:w-[60%] w-full gap-4 flex-col absolute md:static flex bottom-19
                            z-2 md:bg-none bg-gradient-to-b from-transparent from-[0%] via-primary-green/100 via-[20%] to-primary-green to-[100%] pb-4 md:pb-0 md:items-center 
                            px-3 md:px-0 md:justify-center md:text-left pt-10 md:pt-0 rounded-3xl "
                        >
                            <div className="flex flex-col p-0.5 gap-4 w-full ">
                                <p className="2xl:text-sm hidden md:block ">Что такое Pomelo?</p>
                                <h2 className="text-pretty sm:text-[48px]/14 text-[30px]/9 font-bold ">Приложение для анализа<br/> состава продуктов по фото</h2>
                                <p className="sm:text-[22px]/7 text-[17px]/7 mb-1">Сфотографируйте состав — и получите<br className="hidden md:block"/> подробный анализ всех ингредиентов!</p>
                                <div>
                                    <Button
                                        
                                        size="lg"
                                        className="md:w-80 w-full"
                                        as={Link}
                                        color="default"
                                        href={ROUTES.SCANNER}
                                    >
                                        Сканировать
                                    </Button>
                                </div>
                                <p className="text-[15px]/5 hidden md:block">Скоро на App Store и Google Play,<br/> а пока попробуйте веб-версию  </p>
                            </div>
                        </div>
                        <div className="md:flex md:justify-center md:items-center h-full md:w-[40%] hidden w-full">
                            <Image src={imageHeroIphone} className="w-full" width={500} alt="Pomelo - приложение для анализа состава продуктов" />
                        </div>
                    </div>
                </div>
            </div>


            
        </div>
    );
};