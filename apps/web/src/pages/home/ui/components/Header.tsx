import { ROUTES } from "@/shared/consts";
import { Logo } from "@/shared/ui/Logo";
import Link from "next/link";
import { FC } from 'react';

export const Header: FC = () => {

    return (
        <header className="px-4">
            <div className="container-pc py-4 flex justify-between items-center text-white">

                <Link href={ROUTES.HOME}>
                    <div className="flex gap-2 items-center">
                        <Logo className="w-12 h-12"/>
                        <h1 className="text-4xl font-extrabold">Pomelo</h1>
                    </div>
                </Link>

                <ul className="gap-8 hidden md:flex">
                    <li>
                        <Link href={ROUTES.HOME}>
                            Скачать
                        </Link>
                    </li>
                    <li>
                        <Link href={ROUTES.HOME}>
                            Частые вопросы
                        </Link>
                    </li>
                    <li>
                        <Link href={ROUTES.HOME}>
                            Связаться с нами
                        </Link>
                    </li>
                </ul>
            </div>
        </header>
    );
}