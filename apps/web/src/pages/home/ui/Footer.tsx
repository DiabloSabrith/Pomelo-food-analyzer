import { ROUTES } from "@/shared/consts";
import Link from "next/link";
import { FC } from "react";
import imageFooter from '../assets/footer-bg.png'

import { FaTiktok } from "react-icons/fa";
import { FaVk } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import Image from "next/image";

export const Footer: FC = ({}) => {
    return (
        <div className="md:p-5 p-0">
            <div className=" bg-cover bg-center bg-no-repeat rounded-t-3xl md:rounded-b-3xl px-4" style={{ backgroundImage: `url(${imageFooter.src})` }}>
                <div className="container-pc flex justify-beetween flex-wrap py-4 md:gap-0 gap-12">
                <div className="md:w-[70%] w-full  flex flex-col gap-1 md:mb-8 mb-0">
                    <Link href={ROUTES.HOME}>
                        <div className="flex gap-2 items-center">
                            <img src="/logo.svg" alt="Pomelo - приложение для анализа состава продуктов" className="w-12 h-12"/>
                            <h1 className="text-4xl font-bold text-white">Pomelo</h1>
                        </div>
                    </Link>
                    <p className="text-white">Приложение для анализа<br/> состава продуктов</p>
                </div>
                <div className="md:w-[30%] w-full text-white md:mb-8 mb-0">
                    <p className="text-base font-semibold">Техподдержка</p>
                    <div className="flex gap-2 mt-2">
                        <div className="bg-primary-green rounded-full p-2 w-8 h-8 hover:opacity-80 transition-opacity duration-200 flex items-center justify-center">
                            <a href="tiktok.com" target="_blank">
                                <FaTiktok className="size-5"/>
                            </a>
                        </div>
                        <div className="bg-primary-green rounded-full p-2 w-8 h-8 hover:opacity-80 transition-opacity duration-200 flex items-center justify-center">
                            <a href="vk.com" target="_blank">
                                <FaVk className="size-5"/>
                            </a>
                        </div>
                        <div className="bg-primary-green rounded-full p-2 w-8 h-8 hover:opacity-80 transition-opacity duration-200 flex items-center justify-center">
                            <a href="instagram.com" target="_blank">
                                <FaInstagram className="size-5"/>
                            </a>
                        </div>
                    </div>
                </div>
                <div className="md:w-[70%] w-full text-title-white opacity-40 flex flex-col gap-1">
                    <p className="font-light">ИП Рогов Владислав Владимирович</p>
                    <p className="font-light">ИНН: 670301291308</p>
                </div>
                <div className="md:w-[30%] w-full text-title-white opacity-40 flex flex-col justify-end">
                    <p className="font-light">© 2025 Pomelo. Все права защищены</p>
                </div>
            </div>
        </div>
    </div>
        
    );
};
