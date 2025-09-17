import { authApi } from "@/entities/auth";
import { ROUTES } from "@/shared/consts";
import { redirect } from "next/navigation";
import { FC, PropsWithChildren } from 'react';

export const AuthRoute: FC<PropsWithChildren> = async ({children}) => {
    const user = await authApi.getCurrentUser();

    if (!user) return redirect(ROUTES.AUTH_LOGIN);

    return children;
}