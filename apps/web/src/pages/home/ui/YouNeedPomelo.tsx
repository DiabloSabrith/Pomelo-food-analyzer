import { Suptitle } from "@/pages/home/ui/components/Suptitle";
import { Title } from "@/pages/home/ui/components/Title";
import { NextPage } from 'next';
import Image from 'next/image';
import React, { FC, ReactNode } from "react";

import imagePhonesDesktop from '../assets/you-need-pomelo-phones-desktop.png';
import imagePhoneMobile from '../assets/you-need-pomelo-phone-mobile.png';

import DocumentSearchIcon from '../assets/icons/DocSearchIcon.svg';
import SecurityIcon from '../assets/icons/SecurityIcon.svg';
import EditIcon from '../assets/icons/EditIcon.svg';


const items = [
    {
        icon       : <DocumentSearchIcon/>,
        title      : 'Прозрачность',
        description: <>Информация, которую маркетинг скрывает</>
    },
    {
        icon       : <SecurityIcon/>,
        title      : 'Безопасность',
        description: <>ПонятнаяМгновенные предупреждения для аллергиков</>
    },
    {
        icon       : <EditIcon/>,
        title      : 'Осознанность',
        description: <>Понятные цифры и рекомендации<br/> для повседневных решений</>
    },
];

const Item: FC<{ item: { icon: ReactNode, title: string, description: ReactNode } }> = ({
    item: {
        icon,
        title,
        description
    }
}) => (
    <li className='flex gap-4'>
        <div className="shrink-0">{icon}</div>
        <div>
            <h3 className='text-title-black text-lg/[1.1] font-semibold'>{title}</h3>
            <p className='text-subtitle-black text-sm/[1.2] mt-2'>{description}</p>
        </div>
    </li>
);

export const YouNeedPomelo: NextPage = ({}) => {
    return (
        <div className="md:px-5 px-3 md:h-[710px] md:mt-25 mt-16">
            <div className="container-pc flex justify-between items-center h-full">
                <div className="flex flex-col w-full items-center lg:items-start">

                    <Suptitle>Вам точно нужен Pomelo</Suptitle>

                    <Title>
                        Сканируйте состав — выбирайте продукты, безопасные для здоровья
                    </Title>

                    <p className='text-subtitle-black text-lg/[1.2] w-full mt-5 text-pretty'>
                        70% продуктов содержат добавки, влияющие на здоровье.
                        Наш сканер помогает осознанно выбирать — без сложных <br className="md:inline hidden"/> терминов
                        и скрытых ингредиентов
                    </p>

                    {/* Mobile */}
                    <Image
                        alt=""
                        src={imagePhoneMobile}
                        className="lg:hidden block mt-12 object-contain h-full px-5"
                    />

                    <ul className='flex flex-col gap-6 w-full lg:mt-10 mt-15'>
                        {items.map(item => (
                            <Item item={item} key={item.title}/>
                        ))}
                    </ul>
                </div>

                {/* Desktop */}
                <div className="hidden lg:block h-full w-full">
                    <Image alt="" src={imagePhonesDesktop} className="h-full object-contain"/>
                </div>
            </div>
        </div>
    );
};
