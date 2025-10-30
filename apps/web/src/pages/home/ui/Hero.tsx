import { twJoin } from "tailwind-merge";
import { Header } from "./components/Header";
import { ROUTES } from "@/shared/consts";
import { WhiteButton } from "@/shared/ui/buttons";

import { NextPage } from 'next';
import Image from "next/image";
import Link from "next/link";

import imageGreenBg from '../assets/green-bg.png'
import imageHeroPhonesDesktop from '../assets/hero-phones-desktop.png'
import imagePhoneMobile from '../assets/hero-phone-mobile.png'


export const Hero: NextPage = ({}) => {
    return (
        <>
            {/* Desktop */}
            <div className="p-5 h-dvh w-screen pb-4 md:block hidden">
                {/* Block with green bg */}
                <div
                    className="size-full bg-primary-green bg-cover bg-center bg-no-repeat rounded-3xl px-5"
                    style={{ backgroundImage: `url(${imageGreenBg.src})` }}
                >
                    {/* Inner container */}
                    <div className="relative container-pc h-full py-5">

                        <Header/>

                        <div
                            className="h-full flex lg:flex-row md:flex-col-reverse justify-between items-center xl:gap-x-20 gap-x-8 gap-y-10 pt-20 pb-10"
                        >
                            <div
                                className="text-white "
                            >
                                <p className="text-sm font-medium">
                                    Что такое Pomelo?
                                </p>

                                <h2 className="text-pretty lg:text-5xl/[1.1] md:text-4xl/[1.1] text-3xl/9 font-bold my-5">
                                    Приложение для анализа<br/>
                                    состава продуктов по фото
                                </h2>

                                <p className="lg:text-[22px]/[1.2] sm:text-lg/[1.2] text-[17px]/5 mb-3 font-medium">
                                    Сфотографируйте состав — и получите<br/>
                                    подробный анализ всех ингредиентов!
                                </p>

                                <WhiteButton
                                    size="lg"
                                    className="w-[250px] mt-6"
                                    as={Link}
                                    color="default"
                                    href={ROUTES.SCANNER}
                                >
                                    Попробовать
                                </WhiteButton>

                                <p className="text-[15px]/[1.2] mt-4">
                                    Скоро в App Store и Google Play!<br/>
                                    А пока попробуйте веб-версию
                                </p>
                            </div>

                            <div className="grow">
                                <Image
                                    src={imageHeroPhonesDesktop}
                                    className="w-full h-full object-contain"
                                    alt="Pomelo - приложение для анализа состава продуктов"
                                    priority
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/*  Mobile  */}
            <div className="h-dvh w-screen pb-4 md:hidden block">
                <div
                    className="h-full w-full bg-primary-green bg-cover bg-center bg-no-repeat rounded-b-3xl px-3"
                    style={{ backgroundImage: `url(${imageGreenBg.src})` }}
                >
                    <div className="container-pc h-full">
                        <Header/>

                        <div className="relative h-full flex-center overflow-hidden">
                            <Image
                                src={imagePhoneMobile}
                                className="absolute w-full max-h-full h-max top-0 object-contain z-0 px-10 pt-25"
                                alt="Pomelo - приложение для анализа состава продуктов"
                                priority
                            />

                            <div
                                className={twJoin(
                                    "relative text-white mt-auto",
                                    "bg-gradient-to-b from-transparent via-primary-green via-[20%] to-primary-green",
                                    "pt-20 pb-5 rounded-b-3xl z-[]",
                                )}
                            >
                                <h2 className="text-pretty text-3xl/[1.1] font-bold">
                                    Приложение для анализа состава продуктов по фото
                                </h2>

                                <p className="text-[17px]/[1.2] font-medium mt-4">
                                    Сфотографируйте состав — и получите подробный анализ всех ингредиентов!
                                </p>

                                <WhiteButton
                                    size="lg"
                                    className="w-full mt-6"
                                    as={Link}
                                    color="default"
                                    href={ROUTES.SCANNER}
                                >
                                    Сканировать
                                </WhiteButton>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};