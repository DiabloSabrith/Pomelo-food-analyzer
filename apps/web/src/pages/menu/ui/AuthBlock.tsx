import { useAuthStore } from "@/entities/auth";
import { ROUTES } from "@/shared/consts";
import { InternalBackButton } from "@/shared/ui/back-button/ui/InternalBackButton";
import { Skeleton } from "@heroui/react";
import Image from "next/image";
import Link from "next/link";
import { FC } from "react";
import noUserImage from '../assets/no-user.png'

export const AuthBlock: FC = () => {
    const authStore = useAuthStore()

    const handleLogout = () => {
        authStore.logout()
    }

    return (
        <div className="flex items-center gap-4 justify-between w-full ">
                        {authStore.isLoading ? (
                            <>
                                <div className="space-y-2">
                                    <Skeleton className="h-6 w-32" />
                                    <Skeleton className="h-4 w-48" />
                                </div>
                                <Skeleton className="size-16 rounded-full" />
                                
                            </>
                        ) : (
                            <>{ !authStore.user ? (<>

                                        <div className="flex justify-between sm:justify-start sm:gap-4 w-full">
                                            <InternalBackButton />
                                        
                                            <div className="space-y-2 text-start">
                                                <h1 className="text-2xl font-bold text-primary-dark">Войдите в аккаунт</h1>
                                                <p>
                                                    <Link className="text-accent-green" href={ROUTES.AUTH_LOGIN}>Вход</Link>
                                                    <span className="mx-2">|</span>
                                                    <Link className="text-accent-green" href={ROUTES.AUTH_REGISTER}>Регистрация</Link>
                                                </p>
                                            </div>
                                        </div>
                            </>) : 
                            (<>
                                <div className="flex items-center sm:justify-between justify-start gap-4 w-full sm:flex-row flex-col">
                                    <div className="flex items-center gap-4 sm:flex-row flex-col w-full">

                                        <div className="flex items-start justify-between w-full sm:w-auto">
                                            <InternalBackButton />
                                            <Image className="sm:size-16 size-30 rounded-full sm:hidden block " src={authStore.user?.account.avatar || noUserImage} alt="avatar"/>
                                            <div className="w-12 sm:hidden block"></div>
                                        </div>
                                        <div className="flex flex-col sm:items-start items-center ">
                                            <h1 className="text-2xl font-bold text-primary-dark text-center text-left">{authStore.user?.account.name || ""}</h1>
                                            <p className="text-muted-foreground text-center text-left">{authStore.user?.email}</p>
                                            <p className="text-accent-green cursor-pointer" onClick={handleLogout}>Выйти</p>
                                        </div>
                                    </div>

                                    <Image className="sm:size-16 size-25 rounded-full sm:block hidden " src={authStore.user?.account.avatar || noUserImage} alt="avatar"/>
                                    
                                </div>
                                
                            </>) }
                            </>
                        )}
                        
                    </div>);
}