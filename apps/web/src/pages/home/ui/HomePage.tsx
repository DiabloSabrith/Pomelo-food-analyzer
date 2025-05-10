import { Button, Card, CardFooter, Image } from "@heroui/react";
import { NextPage } from 'next';

export const HomePage: NextPage = ({}) => {
    
    return (
        <div className="flex flex-col gap-10 justify-center items-center h-screen">
            <div className="flex flex-col items-center">
                <h1 className="font-bold text-3xl text-orange-300">
                    POMELO
                </h1>

                <p className="font-semibold mt-2 text-lime-400 max-w-xs text-center">
                    Приложение для анализа состава продуктов по их фотографии
                </p>
                <Button variant="ghost" className="uppercase"  color="primary">Button</Button>
                <Button >Начать сканирование</Button>
            </div>

            <Card isFooterBlurred className="border-none" radius="lg">
                <Image
                    alt="Woman listing to music"
                    className="object-cover"
                    height={200}
                    src="https://heroui.com/images/hero-card.jpeg"
                    width={200}
                />
                <CardFooter className="justify-between before:bg-white/10 border-white/20 border-1 overflow-hidden py-1 absolute before:rounded-xl rounded-large bottom-1 w-[calc(100%_-_8px)] shadow-small ml-1 z-10">
                    <p className="text-tiny text-white/80">Available soon.</p>
                    <Button
                        className="text-tiny text-white bg-black/20"
                        color="default"
                        radius="lg"
                        size="sm"
                        variant="flat"
                    >
                        Notify me
                    </Button>
                </CardFooter>
            </Card>
        </div>
    );
};