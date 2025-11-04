'use client';
import { ROUTES } from "@/shared/consts";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { FC } from 'react';

export const RegistrationLink: FC = () => {
    const searchParams = useSearchParams();
    const redirectUrl = searchParams?.get('redirect_url');

    const query = redirectUrl ? { redirect_url: redirectUrl } : {};

    return (
        <Link
            href={{
                pathname: ROUTES.AUTH_REGISTER,
                query,
            }}
            className="text-primary-green font-medium transition-colors duration-200 hover:underline rounded-sm"
        >
            Зарегистрироваться
        </Link>
    );
};