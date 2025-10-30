import { FaTiktok } from "react-icons/fa";
import { FaVk } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { Logo } from "@/shared/ui/Logo";
import { FC } from "react";
import Link from "next/link";

import { ROUTES } from "@/shared/consts";

import imageFooter from '../assets/footer-bg.png'


export const Footer: FC = ({}) => {
    return (
        <div className="md:p-5 p-0">
            <div
                className="bg-cover bg-center bg-no-repeat rounded-t-3xl md:rounded-b-3xl md:px-5 px-3 pb-5 pt-6"
                style={{ backgroundImage: `url(${imageFooter.src})` }}
            >
                <div className="container-pc flex justify-beetween flex-wrap gap-y-12">

                    <div className="md:w-[70%] w-full  flex flex-col gap-1 md:mb-8 mb-0">
                        <Link className="flex gap-3 items-center" href={ROUTES.HOME}>
                            <Logo className="w-10 h-10"/>
                            <h1 className="text-2xl font-extrabold text-white">Pomelo</h1>
                        </Link>

                        <p className="text-white font-medium text-base/[1.3] mt-2.5">
                            Приложение для анализа<br/>
                            состава продуктов
                        </p>
                    </div>

                    <div className="md:w-[30%] w-full text-white md:mb-8 mb-0">
                        <p className="text-base font-semibold">Техподдержка</p>
                        <div className="flex gap-2 mt-2">
                            <a href="tiktok.com" target="_blank"
                               className="bg-primary-green rounded-full p-2 w-8 h-8 hover:opacity-80 transition-opacity duration-200 flex items-center justify-center">
                                <FaTiktok className="size-5"/>
                            </a>
                            <a href="vk.com" target="_blank"
                               className="bg-primary-green rounded-full p-2 w-8 h-8 hover:opacity-80 transition-opacity duration-200 flex items-center justify-center">
                                <FaVk className="size-5"/>
                            </a>
                            <a href="instagram.com" target="_blank"
                               className="bg-primary-green rounded-full p-2 w-8 h-8 hover:opacity-80 transition-opacity duration-200 flex items-center justify-center">
                                <FaInstagram className="size-5"/>
                            </a>
                        </div>
                    </div>

                    <div className="text-sm md:w-[70%] w-full text-title-white/40 flex flex-col gap-1">
                        <p>Рогов Владислав Владимирович</p>
                        <p>ИНН: 670301291308</p>
                    </div>

                    <div className="text-sm md:w-[30%] w-full text-title-white/40">
                        <p>© 2025 Pomelo. Все права защищены</p>
                    </div>
                </div>
            </div>
        </div>
    );
};
