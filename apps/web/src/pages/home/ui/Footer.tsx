import { WhiteButton } from "@/shared/ui/buttons";
import { FaTiktok } from "react-icons/fa";
import { FaVk } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { Logo } from "@/shared/ui/Logo";
import { FC, ReactNode } from "react";
import Link from "next/link";

import { ROUTES } from "@/shared/consts";
import { FaHeadset } from "react-icons/fa6";

import imageFooter from '../assets/footer-bg.png'

// const CircleLink: FC<{Icon: ReactNode, href: string}> = ({Icon, href}) => (
//     <Link
//         href={href}
//         target="_blank"
//         className="bg-primary-green rounded-full p-2 size-8 hover:bg-primary-green/80 flex-center"
//     >
//         <Icon className="size-5"/>
//     </Link>
// );

export const Footer: FC = ({}) => {
    return (
        <div className="md:p-5 p-0 md:mt-30 mt-17" id="footer">
            <div
                className="bg-cover bg-center bg-no-repeat rounded-t-3xl md:rounded-b-3xl md:px-5 px-3 pb-5 pt-6 shadow-2xl"
                style={{ backgroundImage: `url(${imageFooter.src})` }}
            >
                <div className="container-pc grid sm:grid-cols-12 grid-cols-1 gap-10">
                    <div className="col-span-7">
                        <Link className="flex gap-3 items-center" href={ROUTES.HOME}>
                            <Logo className="w-10 h-10"/>
                            <h1 className="text-2xl font-extrabold text-white">Pomelo</h1>
                        </Link>

                        <p className="text-white font-medium text-base/[1.3] mt-2.5">
                            Приложение для анализа<br/>
                            состава продуктов
                        </p>
                    </div>

                    <div className="col-span-5 text-base text-white">
                        <WhiteButton
                            className="w-max h-10 font-semibold flex items-center gap-2"
                            target="_blank"
                            href={ROUTES.SUPPORT}
                            as={Link}
                        >
                            <FaHeadset />
                            Техническая поддержка
                        </WhiteButton>

                        {/*<p className="mt-6">*/}
                        {/*    Pomelo в социальных сетях:*/}
                        {/*</p>*/}

                        {/*<div className="flex gap-2.5 mt-2">*/}
                        {/*    <CircleLink*/}
                        {/*        Icon={FaTiktok}*/}
                        {/*        href={ROUTES.SOCIAL.TIKTOK}*/}
                        {/*    />*/}
                        {/*    <CircleLink*/}
                        {/*        Icon={FaVk}*/}
                        {/*        href={ROUTES.SOCIAL.VK}*/}
                        {/*    />*/}
                        {/*    <CircleLink*/}
                        {/*        Icon={FaInstagram}*/}
                        {/*        href={ROUTES.SOCIAL.INSTAGRAM}*/}
                        {/*    />*/}
                        {/*</div>*/}
                    </div>

                    <div className="col-span-7 text-sm text-title-white/40 flex flex-col gap-1">
                        <p>Рогов Владислав Владимирович</p>
                        <p>ИНН: 670301291308</p>
                    </div>

                    <div className="col-span-5 text-sm text-title-white/40 flex items-end">
                        <p>© 2025 Pomelo. Все права защищены</p>
                    </div>
                </div>
            </div>
        </div>
    );
};
