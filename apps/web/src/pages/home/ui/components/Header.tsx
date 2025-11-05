import { ROUTES } from "@/shared/consts";
import { Logo } from "@/shared/ui/Logo";
import Link from "next/link";
import { FC } from 'react';

export const Header: FC = () => {

    return (
        <header className="absolute top-0 w-full container-pc py-4 flex justify-between items-center text-white">
            <Link href={ROUTES.HOME}>
                <div className="flex gap-2 items-center">
                    <Logo className="w-12 h-12"/>
                    <h1 className="text-4xl font-extrabold">Pomelo</h1>
                </div>
            </Link>

            <ul className="gap-8 hidden md:flex">
                <li>
                    <Link href={ROUTES.HOME_DOWNLOAD} scroll={false}>
                        Скачать
                    </Link>
                </li>
                <li>
                    <Link href={ROUTES.HOME_FAQ} scroll={false}>
                        Частые вопросы
                    </Link>
                </li>
                <li>
                    <Link href={ROUTES.HOME_SUPPORT} scroll={false}>
                        Связаться с нами
                    </Link>
                </li>
            </ul>
        </header>
    );
}