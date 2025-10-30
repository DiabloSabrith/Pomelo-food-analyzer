"use client";
import { Suptitle } from "@/pages/home/ui/components/Suptitle";
import { Title } from "@/pages/home/ui/components/Title";
import { FC } from "react";
import { Accordion, AccordionItem } from '@heroui/accordion';

export const QnA: { question: string, answer: string }[] = [
    {
        question: "Можно ли использовать приложение офлайн?",
        answer  : 'Можно ли использовать приложение офлайн?'
    },
    {
        question: "Насколько точен анализ?",
        answer  : 'Насколько точен анализ?'
    },
    {
        question: "Откуда берутся данные о добавках и вредности?",
        answer  : 'Откуда берутся данные о добавках и вредности?'
    },
    {
        question: "Какие продукты можно сканировать?",
        answer  : 'Какие продукты можно сканировать?'
    },
    {
        question: "Учитывает ли приложение особенности питания?",
        answer  : 'Учитывает ли приложение особенности питания?'
    },
    {
        question: "Безопасно ли хранить мои данные в приложении?",
        answer  : 'Безопасно ли хранить мои данные в приложении?'
    },
];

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
        <div className="md:px-5 px-3 md:mt-30 mt-12">
            <div className="container-pc">
                <Suptitle>Вопросы</Suptitle>

                <Title>
                    Отвечаем на частые вопросы
                </Title>

                <Accordion
                    showDivider={false}
                    className="grid gap-4 md:grid-cols-2 grid-cols-1 w-full md:mt-9 mt-7 px-0"
                >
                    {QnA.map((item) => (
                        <AccordionItem
                            // py-5 px-6
                            className='text-[17px] w-full font-medium cursor-pointer bg-foreground-white rounded-2xl'
                            key={item.question}
                            title={item.question}
                            indicator={({ isOpen }) => (
                                <div
                                    style={{
                                        transform : isOpen ? "rotate(45deg)" : "rotate(0deg)",
                                        transition: "transform 0.2s ease"
                                    }}
                                >
                                    <PlusIcon/>
                                </div>
                            )}
                        >
                            <p className='text-[15px] font-normal'>{item.answer}</p>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>
        </div>
    );
};
