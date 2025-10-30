import { ROUTES } from '@/shared/consts';
import { WhiteButton } from "@/shared/ui/buttons";
import { NextPage } from 'next';
import Image from 'next/image';
import Link from 'next/link';

import imagePhoneMobile from '../assets/download-phone-mobile.png';
import imagePhonesDesktop from '../assets/download-phones-desktop.png';
import imageGreenBg from '../assets/green-bg.png';

export const DownloadNow: NextPage = ({}) => {
    return (
        <>
            {/*  Desktop  */}
            <div
                className="md:block hidden mx-5 px-5 bg-cover bg-center bg-no-repeat rounded-3xl mt-30"
                style={{ backgroundImage: `url(${imageGreenBg.src})` }}
            >
                <div className="relative container-pc flex lg:flex-row flex-col items-center justify-between lg:gap-15">
                    <div
                        className="max-w-[610px] h-full pt-20 lg:pb-20 relative items-center flex-col justify-between"
                    >
                        <h2 className="text-pretty text-[40px]/[1.1] font-bold text-white">
                            Скачайте и проверьте свой первый продукт прямо сейчас
                        </h2>

                        <p className="text-pretty text-white text-xl/[1.2] font-medium mt-5">
                            Начните заботится о своём питании уже сегодня.
                            Сканируйте и узнайте, насколько безопасны
                            продукты, которые вы едите
                        </p>

                        <div className="relative w-full flex justify-center mt-9">
                            <div className="flex gap-6 items-center w-full">
                                <WhiteButton
                                    size="lg"
                                    className="w-60 flex justify-center items-center shadow-md"
                                    as={Link}
                                    href={ROUTES.SCANNER}
                                >
                                    Попробовать
                                </WhiteButton>

                                <p className="text-white text-[15px]/[1.2]">
                                    Скоро в App Store и Google Play!<br/>
                                    а пока попробуйте веб-версию
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="h-full mt-auto">
                        <Image
                            alt=""
                            src={imagePhonesDesktop}
                            className="object-contain h-full"
                            style={{ filter: "drop-shadow(0px 0px 40px rgba(0, 0, 0, 0.25))" }}
                        />
                    </div>
                </div>
            </div>

            {/* TODO */}
            {/*  Mobile  */}
            <div className='md:hidden block md:px-4 px-0 md:h-auto min-h-dvh lg:min-h-auto mt-30'>
                <div className="bg-cover min-h-dvh lg:min-h-full h-full bg-center bg-no-repeat px-4 rounded-3xl"
                     style={{ backgroundImage: `url(${imageGreenBg.src})` }}>
                    <div className='container-pc min-h-dvh lg:min-h-full h-full flex gap-8'>

                        <div
                            className='lg:w-[70%] w-full min-h-dvh lg:min-h-full h-full flex gap-8 flex-col pt-10 relative items-center flex-col justify-between'>

                            <div className='flex flex-col gap-5'>
                                <h2 className='text-pretty md:text-[40px]/11 text-2xl/7 font-bold text-white'>Скачайте и
                                    проверьте свой первый продукт прямо сейчас</h2>
                                <p className='text-pretty text-white sm:text-xl/7 text-[15px]/5 font-light'>Начните
                                    заботится о своём питании уже сегодня. Сканируйте и узнайте, насколько безопасны
                                    продукты, которые вы едите</p>
                            </div>

                            <div className='relative w-full flex justify-center'>
                                <Image alt="" src={imagePhoneMobile}
                                       className="w-full px-10 block min-[500px]:w-[400px] lg:hidden"/>
                                <div className='flex gap-4 items-center absolute lg:static bottom-5 w-full'>
                                    <WhiteButton
                                        size="lg"
                                        className="lg:w-60 w-full w-screen flex justify-center items-center shadow-md"
                                        as={Link}
                                        color="default"
                                        variant="solid"
                                        href={ROUTES.SCANNER}
                                    >
                                        Сканировать
                                    </WhiteButton>
                                    <p className='text-white text-[15px]/5 lg:block hidden'>Скоро на App Store и Google
                                        Play,<br/> а пока попробуйте веб-версию </p>
                                </div>
                            </div>
                        </div>

                        <div className='w-[60%] justify-end flex-col lg:flex hidden'>
                            <div></div>
                            <Image alt="" src={imagePhonesDesktop} className="w-full"
                                   style={{ filter: "drop-shadow(0px 0px 40px rgba(0, 0, 0, 0.25))" }}/>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};
