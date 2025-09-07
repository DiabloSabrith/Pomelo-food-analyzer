'use client'

import { useAuthStore } from "@/entities/auth";
import { observer } from "mobx-react-lite";
import { FC } from 'react';

export const ClientComponent: FC = observer(() => {
    const authStore = useAuthStore();
    console.log(authStore)
    return (
        <div className="">
            {authStore.user?.id}
        </div>
    );
});