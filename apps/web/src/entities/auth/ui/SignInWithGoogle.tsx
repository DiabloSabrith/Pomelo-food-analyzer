'use client';

import { API_BASE_URL } from "@/shared/api/api-instanse";
import { AccountGoogleAuth } from "@app/contracts";
import { Button } from "@heroui/button";
import Image from "next/image";
import { FC } from 'react';
import googleIcon from '../assets/google-logo.svg'

export const SignInWithGoogle: FC = () => {

    const handleGoogleLogin = () => {
        window.location.href = API_BASE_URL + AccountGoogleAuth.path;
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