
import { NextPage } from 'next';
import Image from 'next/image';
import React from "react";
import { BsStars } from "react-icons/bs";
import image2iphone from '../assets/on-iphone-image.png'
import imageIphoneHistory from '../assets/on-iphone-history.png'

export const Info: NextPage = ({}) => {
    return (
        <div className="flex flex-col gap-20 justify-center">
            <div className="flex flex-col gap-5 justify-center items-center h-full px-2">
                <Image src={image2iphone} alt="on-iphone-image"></Image>
                <h4 className='text-accent-green text-center text-xl font-bold text-balance'>Анализируйте состав онлайн с Pomelo</h4>
                <p className='text-center text-balance'>Приложение подскажет вам опасность продукта, и расскажет как опасны отдельные компоненты в составе</p>
            </div>
            <div className="flex flex-col gap-5 justify-center items-center h-full px-2">
                <Image src={imageIphoneHistory} alt="on-iphone-image"></Image>
                <h4 className='text-accent-green text-center text-xl font-bold text-balance'>Сохраняйте историю</h4>
                <p className='text-center text-balance'>Сканированные продукты будут доступны в истории</p>
            </div>
            <div className='flex flex-col gap-2 px-2 pt-25 pb-30' style={{background: 'var(--color-background-ai-feature)'}}>
                <div className='flex gap-2 justify-start text-primary-white align-center'>
                    <BsStars className='w-10 h-10' />
                    <p className='text-2xl font-bold text-balance'>Скоро: ИИ функции</p>
                </div>

                <ul className='flex flex-col gap-1 list-disc list-inside ml-5 text-primary-white' >
                    <li >Анализ состава от ИИ</li>
                    <li>Помощь в выборе продуктов</li>
                    <li>Составление диет индивидуально</li>
                </ul>
            </div>
            
        </div>
    );
};
