'use client'

import { useAuthStore } from "@/entities/auth";
import { useClientId } from "@/shared/yandex-metrika/lib";
import { observer } from "mobx-react-lite";
import { FC } from 'react';

export const ClientComponent: FC = observer(() => {
    const authStore = useAuthStore();
    const clientId = useClientId();

    // Fix hydration error
    // Fix CORS error?!
    return (
        <div className="">
            Loading: {authStore.isLoading.toString()} <br/>
            User id: {authStore.user?.id} <br/>
            Guest id: {authStore.guestId} <br/>
            Yandex metrika client id: {clientId} <br/>
            Fingerprint: {authStore.fingerprint} <br/>
        </div>
    );
});