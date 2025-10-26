
import { NextPage } from 'next';
import Image from 'next/image';
import React from "react";
import image2iphones from '../assets/info-mockup-2.png'
import image1iphone from '../assets/info-mockup.png'
import IDocSearch from '../assets/icons/DocSearchIcon.svg';
import IGood from '../assets/icons/GoodIcon.svg';
import IEdit from '../assets/icons/EditIcon.svg';

export const YouNeedPomelo: NextPage = ({}) => {
    return (
        <div className="container-pc flex justify-between items-center py-20 px-4">
            <div className='lg:w-[45%] flex flex-col gap-4 w-full items-center lg:items-start'>
                <p className='text-subtitle-black text-sm w-full'>Вам точно нужен Pomelo</p>
                <h2 className='text-pretty text-[28px]/8 font-bold'>Сканируйте состав — выбирайте продукты, безопасные для здоровья</h2>
                <p className='text-lg/6 lg:mb-10 mb-0 w-full text-muted'>70% продуктов содержат добавки, влияющие на здоровье. Наш сканер помогает осознанно выбирать — без сложных терминов и скрытых ингредиентов</p>
                <Image alt="" src={image1iphone} className="max-[550px]:w-full max-[800px]:w-2/3 max-[1000px]:w-1/2  lg:hidden block"  />
                <ul className='flex flex-col gap-6 w-full'>
                    <li className='flex gap-4 items-start'>
                        <div>
                            <IDocSearch />
                        </div>
                        <div>
                            <h3 className='text-lg font-bold'>Прозрачность</h3>
                            <p className='text-sm text-muted'>Информация, которую маркетинг скрывает</p>
                        </div>
                    </li>
                    <li className='flex gap-4 items-start'>
                        <div>
                            <IGood />
                        </div>
                        <div>
                            <h3 className='text-lg font-bold'>Безопасность</h3>
                            <p className='text-sm text-muted'>Мгновенные предупреждения для аллергиков </p>
                        </div>
                    </li>
                    <li className='flex gap-4 items-start'>
                        <div>
                            <IEdit />
                        </div>
                        <div>
                            <h3 className='text-lg font-bold'>Осознанность</h3>
                            <p className='text-sm text-muted'>Понятные цифры и рекомендации<br/> для повседневных решений</p>
                        </div>
                    </li>
                </ul>
            </div>
            <div className='lg:w-[55%]'>
                <Image alt="" src={image2iphones} className="h-[750px] w-[100%]  hidden lg:block" />
            </div>
            
            
        </div>
    );
};
