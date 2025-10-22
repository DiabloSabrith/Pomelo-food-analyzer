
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
        <div className="bg-cover bg-center bg-no-repeat px-4" style={{ backgroundImage: `url(${imageHeroBGPC.src})` }}>
            <div className='wrapper flex'>
                <div className='lg:w-[60%] w-full flex gap-8 flex-col lg:py-25 pt-25 relative items-center'>
                    <h2 className='text-4xl font-bold text-title-white'>Скачайте и проверьте свой первый продукт прямо сейчас</h2>
                    <p className='text-title-white'>Начните заботится о своём питании уже сегодня. Сканируйте и узнайте, насколько безопасны продукты, которые вы едите</p>
                    <Image alt="" src={iphone.src} className="h-[90%] md:w-1/4 min-[400px]:w-1/2   block lg:hidden" width={800} height={800} />
                    <div className='flex gap-4 items-center absolute lg:static bottom-5'>
                        <Button
                            variant="flat"
                            size="lg"
                            className="lg:w-60 w-full w-screen mx-3 flex justify-center items-center"
                            as={Link}
                            color="primary"
                            href={ROUTES.SCANNER}
                        >
                            Попробовать
                        </Button>
                        <p className='text-title-white text-sm lg:block hidden'>Скоро на App Store и Google Play,<br/> а пока попробуйте веб-версию  </p>
                    </div>
                    {/* <div className="absolute bottom-5">
                        <Button
                                variant="flat"
                                size="lg"
                                className="w-screen mx-3 flex justify-center items-center lg:hidden"
                                as={Link}
                                color="primary"
                                href={ROUTES.SCANNER}
                        >
                            <p>Попробовать</p>
                        </Button>
                    </div> */}
                </div>
                <div className='w-[50%] justify-end flex-col lg:flex hidden'>
                    <div></div>
                    <Image alt="" src={iphones.src} className="h-[90%] w-auto" width={500} height={500} />
                </div>
            </div>
        </div>
    );
};
