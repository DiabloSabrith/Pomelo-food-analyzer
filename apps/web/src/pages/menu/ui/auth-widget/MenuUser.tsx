import { useAuthStore } from "@/entities/auth";
import { InternalBackButton } from "@/shared/ui/back-button/ui/InternalBackButton";
import { observer } from "mobx-react-lite";
import Image from "next/image";
import { FC } from 'react';

import noUserImage from '../../assets/no-user.png';

export const MenuUser: FC = observer(() => {
    const authStore = useAuthStore()

    const handleLogout = () => {
        authStore.logout()
    }

    return (
        <div
            className="flex items-center sm:justify-between justify-start gap-4 w-full sm:flex-row flex-col rounded-2xl bg-white p-6 shadow-sm"
        >
            <div className="flex items-center gap-4 sm:flex-row flex-col w-full">

                <div className="flex items-start justify-between w-full sm:w-auto">
                    <InternalBackButton/>
                    <Image
                        className="sm:size-16 size-30 rounded-full sm:hidden block "
                        width={120}
                        height={120}
                        src={authStore.user?.account.avatar || noUserImage}
                        alt="avatar"
                    />
                    <div className="w-12 sm:hidden block"></div>
                </div>

                <div className="flex flex-col sm:items-start items-center ">
                    <h1 className="text-2xl font-bold text-background-dark text-center text-left">
                        {authStore.user?.account.name || ""}
                    </h1>

                    <p className="text-muted-foreground text-center text-left">
                        {authStore.user?.email}
                    </p>

                    <p className="text-primary-green cursor-pointer" onClick={handleLogout}>
                        Выйти
                    </p>
                </div>
            </div>

            <Image
                className="sm:size-16 size-25 rounded-full sm:block hidden "
                src={authStore.user?.account.avatar || noUserImage}
                alt="avatar"
                width={100}
                height={100}
            />
        </div>
    );
});