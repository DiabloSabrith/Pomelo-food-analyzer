'use client';

import { useAuthStore } from "@/entities/auth";
import { AuthSkeleton } from "@/pages/menu/ui/auth-widget/AuthSkeleton";
import { MenuGuest } from "@/pages/menu/ui/auth-widget/MenuGuest";
import { MenuUser } from "@/pages/menu/ui/auth-widget/MenuUser";
import { observer } from "mobx-react-lite";
import { FC } from "react";

export const AuthWidget: FC = observer(() => {
    const authStore = useAuthStore();

    if (authStore.isLoading) return <AuthSkeleton />;

    if (!authStore.user) return <MenuGuest />;

    return <MenuUser />
});