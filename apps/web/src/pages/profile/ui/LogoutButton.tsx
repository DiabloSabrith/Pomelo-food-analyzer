'use client';

import { useAuthStore } from "@/entities/auth";
import { GreenButton } from "@/shared/ui/buttons";
import { FC } from 'react';

export const LogoutButton: FC = () => {
    const authStore = useAuthStore();

    return (
        <GreenButton onPress={() => authStore.logout()}>Выйти</GreenButton>
    );
}