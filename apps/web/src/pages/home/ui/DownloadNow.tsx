import { ROUTES } from "@/shared/consts";
import { WhiteButton } from "@/shared/ui/buttons";
import { NextPage } from "next";
import Image from "next/image";
import Link from "next/link";

import imagePhoneMobile from "../assets/download-phone-mobile.png";
import imagePhonesDesktop from "../assets/download-phones-desktop.png";
import imageGreenBg from "../assets/green-bg.png";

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
                                    className="w-60"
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

            {/*  Mobile  */}
            <div className="md:hidden block mt-16">
                <div
                    className="bg-cover bg-center bg-no-repeat rounded-3xl overflow-hidden"
                    style={{ backgroundImage: `url(${imageGreenBg.src})` }}
                >
                    <div className="relative container-pc pt-10 px-3 max-h-dvh flex flex-col">
                        <h2 className="text-pretty text-2xl/[1.1] font-bold text-white">
                            Скачайте и проверьте свой первый продукт прямо сейчас
                        </h2>

                        <p className="text-pretty text-white text-[15px]/[1.3] mt-5">
                            Начните заботится о своём питании уже сегодня.
                            Сканируйте и узнайте, насколько безопасны
                            продукты, которые вы едите
                        </p>

                        <Image
                            alt=""
                            src={imagePhoneMobile}
                            className="w-full max-h-[70vh] px-12 mt-8 object-contain"
                        />

                        <WhiteButton
                            size="lg"
                            as={Link}
                            href={ROUTES.SCANNER}
                            className="absolute left-3 right-3 bottom-5"
                        >
                            Сканировать
                        </WhiteButton>
                    </div>
                </div>
            </div>
        </>
    );
};
