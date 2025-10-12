'use client';

import { API_BASE_URL } from "@/shared/api/api-instanse";
import { useReachGoalCallback } from "@/shared/yandex-metrika/lib";
import { AccountGoogleAuth } from "@app/contracts";
import { Button } from "@heroui/button";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { FC } from 'react';
import googleIcon from '../assets/google-logo.svg'

export const SignInWithGoogle: FC = () => {
    const searchParams = useSearchParams();
    const redirectUrl = searchParams?.get('redirect_url');
    const reachGoal = useReachGoalCallback();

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
            startContent={<Image src={googleIcon} alt="" />}
            onPress={handleGoogleLogin}
        >
            Войти с помощью Google
        </Button>
    );
}