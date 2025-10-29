
import DocumentIcon from "@/pages/home/assets/icons/DocIcon.svg";
import GraphIcon from "@/pages/home/assets/icons/GraphIcon.svg";
import AiAnalysisIcon from "@/pages/home/assets/icons/InputIcon.svg";
import WarningIcon from "@/pages/home/assets/icons/WarningIcon.svg";
import { Suptitle } from "@/pages/home/ui/components/Suptitle";
import { Title } from "@/pages/home/ui/components/Title";
import { NextPage } from 'next';
import Image from 'next/image';
import React, { ReactNode } from "react";

import image2iphones from '../assets/info-mockup-2.png'
import image1iphone from '../assets/info-mockup.png'

import DocumentSearchIcon from '../assets/icons/DocSearchIcon.svg';
import SecurityIcon from '../assets/icons/SecurityIcon.svg';
import EditIcon from '../assets/icons/EditIcon.svg';


const items = [
    {
        icon: <DocumentSearchIcon/>,
        title: 'Прозрачность',
        description: <>Информация, которую маркетинг скрывает</>
    },
    {
        icon: <SecurityIcon/>,
        title: 'Безопасность',
        description: <>ПонятнаяМгновенные предупреждения для аллергиков</>
    },
    {
        icon: <EditIcon/>,
        title: 'Осознанность',
        description: <>Понятные цифры и рекомендации<br/> для повседневных решений</>
    },
];

const Item: FC<{item: {icon: ReactNode, title: string, description: ReactNode}}> = ({ item: { icon, title, description } }) => (
    <li className='flex gap-4'>
        {icon}
        <div>
            <h3 className='text-title-black text-lg/[1.1] font-semibold'>{title}</h3>
            <p className='text-subtitle-black text-sm/[1.2] mt-2'>{description}</p>
        </div>
    </li>
);

export const YouNeedPomelo: NextPage = ({}) => {
    return (
        <div className="md:px-5 md:h-[710px] mt-25">
            <div className="container-pc flex justify-between items-center h-full">
                <div className="flex flex-col w-full items-center lg:items-start pb-20">

                    <Suptitle>Вам точно нужен Pomelo</Suptitle>

                    <Title>
                        Сканируйте состав — выбирайте продукты, безопасные для здоровья
                    </Title>

                    <p className='text-subtitle-black text-lg/[1.2] w-full mt-5 text-pretty'>
                        70% продуктов содержат добавки, влияющие на здоровье.
                        Наш сканер помогает осознанно выбирать — без сложных <br className="md:inline hidden"/> терминов и скрытых ингредиентов
                    </p>

                    <Image alt="" src={image1iphone} className="max-[550px]:w-full max-[800px]:w-2/3 max-[1000px]:w-1/2  lg:hidden block"  />

                    <ul className='flex flex-col gap-6 w-full lg:mt-10 mt-0'>
                        {items.map(item => (
                            <Item item={item} key={item.title} />
                        ))}
                    </ul>
                </div>

                <div className="hidden lg:block h-full w-full">
                    <Image alt="" src={image2iphones} className="h-full object-contain" />
                </div>
            </div>
        </div>
    );
};
