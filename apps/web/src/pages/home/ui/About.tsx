
import { Suptitle } from "@/pages/home/ui/components/Suptitle";
import { Title } from "@/pages/home/ui/components/Title";
import { NextPage } from 'next';
import React, { FC, ReactNode } from "react";
import Image from 'next/image';
import { FaCircle } from "react-icons/fa6";

import imageAboutPhone from '../assets/about-phone.png';

const aboutItems = [
    {
        title: 'Сфотографируйте состав продукта',
        description: <>Сделайте чёткоё фото, на котором будет виден состав</>
    },
    {
        title: 'Получите детальный анализ',
        description: <>Можно быстро определить опасность продукта с помощью Индекса вредности. Или изучить описание каждого ингредиента в отдельности</>
    },
    {
        title: 'Дополнительный AI Анализ',
        description: <>Искусственный интеллект даст дополнительные<br/>рекомендации, например, суточную норму</>
    },
];

const AboutItem: FC<{item: {title: string, description: ReactNode}}> = ({ item: { title, description } }) => (
    <li className="p-5 bg-foreground-white rounded-medium shadow-card-sm">
        <h3 className="flex items-center gap-4 text-title-black text-lg/[1.1] font-semibold text-pretty">
            <FaCircle className="text-primary-green size-2 shrink-0" />
            {title}
        </h3>
        <p className="text-subtitle-black text-sm/[1.2] ml-6 mt-2 text-pretty">{description}</p>
    </li>
);

export const About: NextPage = ({}) => {
    return (
        <div className="md:px-5 px-3 md:mt-30 mt-16">
            <div className="container-pc flex justify-between items-center xl:gap-20 lg:gap-8 md:gap-5 gap-0">
                <div className="hidden md:block w-full h-full">
                    <Image alt="" src={imageAboutPhone} className="h-full object-contain" />
                </div>

                <div className='flex flex-col items-center md:items-start w-full lg:min-w-[600px]'>
                    <Suptitle>О приложении</Suptitle>

                    <Title>
                        Сфотографируйте этикетку <br/>
                        и получите детальный анализ
                    </Title>

                    <p className='text-subtitle-black text-lg/[1.2] mt-5 max-w-[517px]'>
                        Pomelo выявляет опасные Е-добавки, сахар, консерванты, красители и аллергены
                        и помогает понять, насколько продукт безопасен для вашего здоровья
                    </p>

                    <Image
                        alt=""
                        src={imageAboutPhone}
                        className="w-fulll md:hidden block object-contain px-2 my-13"
                    />

                    <ul className="flex flex-col gap-2 mt-8">
                        {aboutItems.map(aboutItem => (
                            <AboutItem item={aboutItem} key={aboutItem.title} />
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
};
