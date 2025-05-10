import { Button } from "@heroui/button";
import { NextPage } from 'next';

export const HomePage: NextPage = ({}) => {
    
    return (
        <div className="flex justify-center items-center h-screen">
            <div className="flex flex-col items-center">
                <h1 className="font-bold text-3xl text-orange-300">
                    POMELO
                </h1>

                <p className="font-semibold mt-2 text-lime-400 max-w-xs text-center">
                    Приложение для анализа состава продуктов по их фотографии
                </p>
                <Button className="uppercase"  color="primary">Button</Button>
                <Button >Начать сканирование</Button>
            </div>
        </div>
    );
};