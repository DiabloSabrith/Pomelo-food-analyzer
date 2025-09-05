import { ROUTES } from "@/shared/consts";
import { GreenButton } from "@/shared/ui/buttons/GreenButton";
import { Header } from "@/shared/ui/layout/Header";
import { Alert } from "@heroui/alert";
import { Link } from "@heroui/link";
import { NextPage } from 'next';
import React from "react";

export const HomePage: NextPage = ({}) => {
    return (
        <div className="flex flex-col gap-10 justify-center items-center h-screen">
            <Header/>

            <div className="fixed top-26 px-4">
                <Alert
                    className="w-full"
                    color="default"
                    title={<>
                        Это бета-версия приложения, которая может работать нестабильно
                    </>}
                />
            </div>



            <div className="flex flex-col items-center w-full px-4">

                {/*<Card*/}
                {/*    shadow="lg"*/}
                {/*    className="rounded-3xl overflow-visible"*/}
                {/*>*/}
                {/*    <CardBody className="relative overflow-visible text-lg flex flex-col gap-2 p-4">*/}
                {/*        <h1 className="font-extrabold font-nunito text-5xl text-center text-shadow-md text-shadow-orange-400 text-orange-400">*/}
                {/*            POMELO*/}
                {/*        </h1>*/}

                {/*        <p>*/}
                {/*            Это приложение для анализа состава продуктов по фотографии этикетки с составом*/}
                {/*        </p>*/}

                {/*        <Divider />*/}

                {/*        <p>*/}
                {/*            Приложение анализирует вредные ингредиенты и Е-добавки и выдает подробный отчет с индексом вредности и описанием каждой добавки.*/}
                {/*        </p>*/}
                {/*    </CardBody>*/}
                {/*</Card>*/}

                <div className="p-6 rounded-4xl bg-white shadow-lg text-center my-5 w-full">
                    <h1 className="font-extrabold font-nunito text-6xl text-shadow-md text-shadow-orange-400 text-orange-400">
                        POMELO
                    </h1>
                    <p className="font-medium text-xl mt-4 text-[#77825a] max-w-sm mx-auto text-pretty text-left">
                        Это приложение для анализа добавок в продуктах по фотографии этикетки с составом
                    </p>
                </div>

                <GreenButton
                    as={Link}
                    href={ROUTES.SCANNER}
                    size="lg"
                >
                    Начать сканирование
                </GreenButton>
            </div>
        </div>
    );
};
