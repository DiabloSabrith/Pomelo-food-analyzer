
import { NextPage } from 'next';
import Image from 'next/image';
import React from "react";
import imageHeroBGPC from '../assets/hero-bg-pc.png'
import { Button } from '@heroui/button';
import Link from 'next/link';
import { ROUTES } from '@/shared/consts';
import iphones from '../assets/dn-two-iphones-without-bottom.png'
import iphone from '../assets/dn-one-iphone-mockup-without-bottom.png'

export const DownloadNow: NextPage = ({}) => {
    return (
        <div className='md:px-4 px-0 md:h-auto min-h-dvh lg:min-h-auto'>
            <div className="bg-cover min-h-dvh lg:min-h-full h-full bg-center bg-no-repeat px-4 rounded-3xl" style={{ backgroundImage: `url(${imageHeroBGPC.src})` }}>
                <div className='container-pc min-h-dvh lg:min-h-full h-full flex gap-8'>
                    <div className='lg:w-[70%] w-full min-h-dvh lg:min-h-full h-full flex gap-8 flex-col lg:py-25 lg:pt-25 pt-10 relative items-center flex-col justify-between'>
                        <div className='flex flex-col gap-5'>
                            <h2 className='text-pretty md:text-[40px]/11 text-[24px]/7 font-bold text-white'>Скачайте и проверьте свой первый продукт прямо сейчас</h2>
                            <p className='text-pretty text-white sm:text-[20px]/7 text-[15px]/5 font-light'>Начните заботится о своём питании уже сегодня. Сканируйте и узнайте, насколько безопасны продукты, которые вы едите</p>
                        </div>
                        <div className='relative w-full flex justify-center'>
                            <Image alt="" src={iphone.src} className="w-full px-10 block min-[500px]:w-[400px] lg:hidden" width={800} height={800} />
                            <div className='flex gap-4 items-center absolute lg:static bottom-5 w-full'>
                                <Button
                                    size="lg"
                                    className="lg:w-60 w-full w-screen mx-3 flex justify-center items-center shadow-md"
                                    as={Link}
                                    color="default"
                                    variant="solid"
                                    href={ROUTES.SCANNER}
                                >
                                    Сканировать
                                </Button>
                                <p className='text-white text-[15px]/5 lg:block hidden'>Скоро на App Store и Google Play,<br/> а пока попробуйте веб-версию  </p>
                            </div>
                        </div>
                    </div>
                    <div className='w-[60%] justify-end flex-col lg:flex hidden'>
                        <div></div>
                        <Image alt="" src={iphones.src} className="w-[100%]" style={{filter: "drop-shadow(0px 0px 40px rgba(0, 0, 0, 0.25))"}} width={500} height={500} />
                    </div>
                </div>
            </div>
        </div>
    );
};
