
import { NextPage } from 'next';
import Image from 'next/image';
import React from "react";
import { BsStars } from "react-icons/bs";
import twoIphonesWithAppImage from '../assets/info_apps_on_2iphones.png'
import iphomeWithAppHistoryImage from '../assets/info_apps_on_iphone_history.png'

export const Info: NextPage = ({}) => {
    return (
        <div className="flex flex-col gap-20 justify-center">
            <div className="flex flex-col gap-5 justify-center items-center h-full px-2">
                <Image src={twoIphonesWithAppImage} alt="Pomelo - приложение для анализа состава продуктов" className="w-lg"/>
                <h4 className='text-primary-green text-center text-xl font-bold text-balance'>Анализируйте состав с Pomelo</h4>
                <p className='text-center text-balance'>Приложение подскажет вам вредность продуктов и расскажет пользу и вред каждой добавки в составе</p>
            </div>
            <div className="flex flex-col gap-5 justify-center items-center h-full px-2">
                <Image src={iphomeWithAppHistoryImage} alt="Pomelo - приложение для анализа состава продуктов" className="w-lg"/>
                <h4 className='text-primary-green text-center text-xl font-bold text-balance'>Сохраняйте историю</h4>
                <p className='text-center text-balance'>Все отсканированные продукты будут доступны на вкладке История</p>
            </div>
            {/*  don't watch how i make background pls (P.S. i hate tailwild)   */}
            <div className='flex flex-col gap-2 px-2 pt-25 pb-30' style={{ backgroundImage: 'linear-gradient(to bottom, transparent 0%, var(--color-primary-green) 20%)'}}>
                <div className='mx-auto max-w-7xl'>
                    <div className='flex gap-2 justify-start text-background-white align-center'>
                        <BsStars className='w-10 h-10' />
                        <p className='text-2xl font-bold text-balance'>ИИ функции</p>
                    </div>

                    <ul className='flex flex-col gap-1 list-disc list-inside ml-5 text-background-white' >
                        <li >Анализ состава от ИИ</li>
                        <li>Помощь в выборе продуктов</li>
                        <li>Скоро: настройки сканера и редактирование диеты</li>
                    </ul>
                </div>
            </div>

            
            
        </div>
    );
};
