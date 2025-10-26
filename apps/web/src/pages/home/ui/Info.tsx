
import { NextPage } from 'next';
import React from "react";
import image from '../assets/info-mockup.png'
import Image from 'next/image';
import ICircle from '../assets/icons/CircleIcon.svg';

export const Info: NextPage = ({}) => {
    return (
        <div className="container-pc flex justify-between items-center py-20 md:gap-20 gap-0">
            <Image alt="" src={image} className="h-[500px] w-[400px] lg:h-[700px] lg:w-[600px] hidden md:block" />
            <div className='flex flex-col gap-6 items-center md:items-start p-4 w-full md:w-3/5'>
                <p className='text-subtitle-black text-sm w-full'>О приложении</p>
                <h2 className='text-pretty text-[28px]/8 font-bold w-full'>Сфотографируйте этикетку <br/>и получите детальный анализ</h2>
                <p className='text-lg/6 text-muted'>Pomelo выявляет опасные Е-добавки, сахар, консерванты, красители и аллергены и помогает понять, насколько продукт безопасен для вашего здоровья</p>
                <Image alt="" src={image} className="max-[600px]:w-2/3 max-[500px]:w-full md:hidden block"  />
                <ul className='flex flex-col gap-2'>
                    <li className="flex gap-4 p-4 items-start bg-primary-action rounded-3xl">
                        <div>
                            <ICircle/>
                        </div>
                        <div>
                            <h3 className='text-base/5 font-bold mb-1'>Сфотографируйте состав продукта</h3>
                            <p className='text-sm/5 font-regular text-muted'>Сделайте чёткоё фото, на котором будет виден состав</p>
                        </div>
                    </li>
                    <li className="flex gap-4 p-4 items-start bg-primary-action rounded-3xl">
                        <div>
                            <ICircle/>
                        </div>
                        <div>
                            <h3 className='text-base/5 font-bold mb-1'>Получите детальный анализ</h3>
                            <p className='text-sm/5 font-regular text-muted'>Можно быстро определить опасность продукта с помощью Индекса вредности. Или изучить описание каждого ингредиента в отдельности</p>
                        </div>
                    </li>
                    <li className="flex gap-4 p-4 items-start bg-primary-action rounded-3xl">
                        <div>
                            <ICircle/>
                        </div>
                        <div>
                            <h3 className='text-base/5 font-bold mb-1'>Дополнительный AI Анализ</h3>
                            <p className='text-sm/5 font-regular text-muted'>Искусственный интеллект даст дополнительные рекомендации, например, суточную норму</p>
                        </div>
                    </li>
                </ul>
            </div>
        </div>
    );
};
