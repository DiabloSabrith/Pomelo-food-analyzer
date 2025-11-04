'use client'

import { useAuthStore } from "@/entities/auth";
import { useClientId } from "@/shared/yandex-metrika/lib";
import { observer } from "mobx-react-lite";
import { FC } from 'react';

export const ClientComponent: FC = observer(() => {
    const authStore = useAuthStore();
    const clientId = useClientId();

    return (
        <div className="">
            User id: {authStore.user?.id} <br/>
            Guest id: {authStore.guestId} <br/>
            Yandex metrika client id: {clientId} <br/>
            Fingerprint: {authStore.fingerprint} <br/>
        </div>
    );
});