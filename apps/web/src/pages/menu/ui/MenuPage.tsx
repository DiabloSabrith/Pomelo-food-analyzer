"use client"

import { observer } from "mobx-react-lite"
import { useAuthStore } from "@/entities/auth" 
import { Card, CardHeader } from "@heroui/react"
import { Skeleton } from "@heroui/react"
import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import noUserImage from '../assets/no-user.png'
import { container, item, widgets } from "../models"
import { ROUTES } from "@/shared/consts"
import { CardSkeleton } from "./CardSkeleton"
import { Version } from "@/shared/ui/layout/Version"
import { PlugInBackButton } from "@/shared/ui/back-button/ui/PlugInBackButton"
import { FaWallet } from "react-icons/fa6";
import { useQuota } from "@/entities/quota"

export const MenuPage = observer(() => {
    const authStore = useAuthStore()
    const quota = useQuota()

    const handleLogout = () => {
        authStore.logout()
    }

    

    return (
        <div className="min-h-screen p-6 pb-24">
            
            <div className="mx-auto max-w-3xl">
                {/* User Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="mb-8 flex items-center justify-between rounded-2xl bg-white p-6 shadow-sm sm:flex-row flex-col"
                    >
                    
                        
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
                                            <PlugInBackButton />
                                        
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
                                            <PlugInBackButton />
                                            <Image className="sm:size-16 size-30 rounded-full sm:hidden block " src={authStore.user?.avatar || noUserImage} alt="avatar"/>
                                            <div className="w-12 sm:hidden block"></div>
                                        </div>
                                        <div className="flex flex-col sm:items-start items-center ">
                                            <h1 className="text-2xl font-bold text-primary-dark text-center text-left">{authStore.user?.name || authStore.user?.username}</h1>
                                            <p className="text-muted-foreground text-center text-left">{authStore.user?.email}</p>
                                            <p className="text-accent-green cursor-pointer" onClick={handleLogout}>Выйти</p>
                                        </div>
                                    </div>

                                    <Image className="sm:size-16 size-25 rounded-full sm:block hidden " src={authStore.user?.avatar || noUserImage} alt="avatar"/>
                                    
                                </div>
                                
                            </>) }
                            </>
                        )}
                        
                    </div>
                </motion.div>

                <motion.div variants={container} initial="hidden" animate="show" className="mb-6 rounded-2xl bg-gradient-to-r from-[color:var(--color-accent-green)] to-[color:var(--color-accent-lightgreen)] shadow-xl">
                    <Link href={ROUTES.MENU} className="p-4 flex gap-4 justify-between no-underline h-full items-center sm:flex-row flex-col align-items">
                        <div className="flex mb-2 flex-col">
                            <h2 className="text-2xl font-bold text-primary-white">Подписка Pomelo Plus</h2>
                            <p className="text-primary-white opacity-80">Бесконечные сканирования и ИИ анализ</p>
                        </div>
                        <div>
                            <h3 className="text-4xl font-bold text-primary-white">299р/мес</h3>
                        </div>
                    </Link>
                </motion.div>

                {/* Widgets Grid */}
                 <motion.div variants={container} initial="hidden" animate="show" className="grid gap-2 grid-cols-2 grid-rows-auto">
                { quota.isLoading ? ( 
                    <CardSkeleton/>
                        ) : (
                    <Link href={ROUTES.MENU} className="no-underline">
                        <Card isPressable className="bg-white transition-all hover:shadow-md h-full rounded-3xl w-full" >
                            <CardHeader>
                                <div className="flex flex-col justify-between gap-4 w-full">
                                    <div className="flex items-center justify-between w-full">
                                            <FaWallet className="size-8 text-accent-green" />
                                        <p className="text-2xl font-bold text-primary-dark">{quota.data?.quota.balance}</p>
                                    </div>
                                    <div>
                                        <h3 className="text-primary-dark font-bold text-lg text-start">Кошелёк</h3>
                                        <p className="text-muted-foreground text-sm text-start">Баланс сканов</p>
                                    </div>
                                                
                                </div>
                            </CardHeader>
                        </Card>
                    </Link>
                    ) }
                    {widgets.map((widget) => (
                        <motion.div key={widget.id} variants={item}>
                            {authStore.isLoading ? (
                                <CardSkeleton/>
                            ) : (
                                <Link href={widget.link} className="no-underline">
                                        <Card className="bg-white transition-all hover:shadow-md h-full rounded-3xl w-full" isPressable>
                                        <CardHeader className="h-full">
                                                <div className="flex flex-col justify-between gap-4 h-full">
                                                            <widget.icon className="size-8 text-accent-green " />
                                                    <div>
                                                            <h3 className="text-primary-dark font-bold text-lg text-start">{widget.title}</h3>
                                                            {widget.description && <p className="text-muted-foreground text-sm text-start">{widget.description}</p>}
                                                    </div>
                                                
                                                </div>
                                        </CardHeader>

                                        </Card>
                                </Link>
                            )}
                        </motion.div>
                    ))}
                </motion.div>
                <Version/>
            </div>
        </div>
    )
})

