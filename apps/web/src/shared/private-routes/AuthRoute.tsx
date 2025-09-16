'use client'
import { useAuthStore } from "@/entities/auth";
import { ROUTES } from "@/shared/consts";
import { observer } from "mobx-react-lite";
import { redirect } from "next/navigation";
import { FC, PropsWithChildren } from 'react';

export const AuthRoute: FC<PropsWithChildren> = observer(({children}) => {
    const {user, isLoading} = useAuthStore();
    console.log(user, isLoading)
    if (isLoading)
        return 'Загрузка...'

    if (!user)
        redirect(ROUTES.AUTH_LOGIN);

    return children;
});