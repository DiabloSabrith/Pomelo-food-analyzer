'use client';

import { API_BASE_URL } from "@/shared/api/api-instanse";
import { ROUTES, siteUrl } from "@/shared/consts";
import { useReachGoalCallback } from "@/shared/yandex-metrika/lib";
import { AccountGoogleAuth } from "@app/contracts";
import { Button } from "@heroui/button";
import { useSearchParams } from "next/navigation";
import { FC } from 'react';

import GoogleIcon from '../assets/google-logo.svg';

const defaultRedirectUrl = siteUrl + ROUTES.HOME;

export const SignInWithGoogle: FC = () => {
    const searchParams = useSearchParams();
    const redirectUrl = searchParams?.get('redirect_url') ?? defaultRedirectUrl;
    const reachGoal = useReachGoalCallback();

    console.log(redirectUrl)

    const handleGoogleLogin = () => {
        reachGoal('login-by-google');

        // Add redirect_url to redirect here after login
        const url = new URL(API_BASE_URL + AccountGoogleAuth.path);
        if (redirectUrl) url.searchParams.set('redirect_url', redirectUrl);

        window.location.href = url.toString();
    };

    return (
        <Button
            variant="bordered"
            size="lg"
            radius="lg"
            className="w-full h-12 font-semibold text-gray-700"
            startContent={<GoogleIcon />}
            onPress={handleGoogleLogin}
        >
            Войти с помощью Google
        </Button>
    );
}