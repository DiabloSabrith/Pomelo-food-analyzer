'use client';
import { ROUTES } from "@/shared/consts";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { FC } from 'react';

export const LoginLink: FC = () => {
    const searchParams = useSearchParams();
    const redirectUrl = searchParams?.get('redirect_url');

    const query = redirectUrl ? { redirect_url: redirectUrl } : {};

    return (
        <Link
            href={{
                pathname: ROUTES.AUTH_LOGIN,
                query,
            }}
            className="text-primary-green font-medium transition-colors duration-200 hover:underline rounded-sm"
        >
            Войти
        </Link>
    );
};