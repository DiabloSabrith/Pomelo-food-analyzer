"use client";
import { Accordion, AccordionItem } from '@heroui/accordion';
import React, { FC } from "react";
import { QnA } from '../models';

const PlusIcon = () => {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none">
            <line x1="8.75" y1="0.75" x2="8.75" y2="17.25" stroke="#69A93F" strokeWidth="1.5" strokeLinecap="round"/>
            <line x1="0.75" y1="9.25" x2="17.25" y2="9.25" stroke="#69A93F" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
    )
}

export const FAQ: FC = ({}) => {
    return (
        <div className="wrapper px-4 py-20 flex flex-col gap-4">
            <p className='text-subtitle-black text-xs w-full'>Вопросы</p>
            <h2 className='text-4xl font-bold w-full'>Отвечаем на частые вопросы</h2>
            {/* ЧЕРНОВОЙ ВАРИАНТ БЕЗ МОДЕЛИ!!!! */}
                <div>
                    <Accordion showDivider={false} className='flex flex-wrap w-full items-center gap-4'>
                        {QnA.map((item) => (
                            <AccordionItem className='md:w-[48.5%] hover:cursor-pointer w-full bg-primary-action px-4 rounded-2xl ' key={item.id} title={item.question} indicator={({ isOpen }) => (
                                <div
                                    style={{
                                    transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
                                    transition: "transform 0.2s ease"
                                    }}
                                >
                                    <PlusIcon />
                                </div>
                                )}>
                                <p>{item.answer}</p>
                            </AccordionItem>
                        ))}
                        
                    </Accordion>
                </div>
            
        </div>
    );
};
