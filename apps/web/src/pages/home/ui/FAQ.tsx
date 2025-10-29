"use client";
import { Suptitle } from "@/pages/home/ui/components/Suptitle";
import { FC } from "react";
import { QnA } from '../models';
import { Accordion, AccordionItem } from '@heroui/accordion';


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
        <div className="container-pc px-4 py-20 flex flex-col gap-4">
            <Suptitle>Вопросы</Suptitle>
            <h2 className='text-title-black text-pretty text-[28px]/7 font-bold w-full'>Отвечаем на частые вопросы</h2>
            <div>
                <Accordion showDivider={false} className='grid gap-4 md:!grid-cols-2 !grid-cols-1 w-full'>
                    {QnA.map((item) => (
                        <AccordionItem className='text-[17px] w-full font-medium hover:cursor-pointer bg-primary-action px-4 rounded-2xl ' key={item.id} title={item.question} indicator={({ isOpen }) => (
                            <div
                                style={{
                                    transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
                                    transition: "transform 0.2s ease"
                                }}
                            >
                                <PlusIcon />
                            </div>
                            )}>
                            <p className='text-[15px] font-normal'>{item.answer}</p>
                        </AccordionItem>
                    ))}        
                </Accordion>
            </div>
        </div>
    );
};
