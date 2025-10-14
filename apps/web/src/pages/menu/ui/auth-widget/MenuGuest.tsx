import { ROUTES } from "@/shared/consts";
import { InternalBackButton } from "@/shared/ui/back-button/ui/InternalBackButton";
import Link from "next/link";
import { FC } from 'react';

export const MenuGuest: FC = () => {
    return (
        <div className="flex items-center justify-between sm:justify-start sm:gap-4 w-full rounded-3xl bg-white p-6 shadow-sm">
            <InternalBackButton/>

            <div className="space-y-2 text-start">
                <h1 className="text-2xl font-bold text-primary-dark">Войдите в аккаунт</h1>

                <p>
                    <Link className="text-accent-green" href={ROUTES.AUTH_LOGIN}>Вход</Link>
                    <span className="mx-2">|</span>
                    <Link className="text-accent-green" href={ROUTES.AUTH_REGISTER}>Регистрация</Link>
                </p>
            </div>
        </div>
    );
}