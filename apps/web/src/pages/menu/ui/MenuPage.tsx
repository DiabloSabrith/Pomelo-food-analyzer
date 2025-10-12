"use client"

import { observer } from "mobx-react-lite"
import { motion } from "framer-motion"
import Link from "next/link"
import { container } from "../models"
import { ROUTES } from "@/shared/consts"
import { Version } from "@/shared/ui/layout/Version"
import { QuotaCard } from "./Cards/QuotaCard"
import {MenuBaseCardWrapper } from "./MenuBaseCardsWrapper"
import { AuthBlock } from "./AuthBlock"

export const MenuPage = observer(() => {
    return (
        <div className="min-h-screen p-6 pb-24">
            
            <div className="mx-auto max-w-3xl">
                {/* User Header */}
                <motion.div 
                    variants={container} initial="hidden" animate="show"
                    className="mb-8 flex items-center justify-between rounded-2xl bg-white p-6 shadow-sm sm:flex-row flex-col"
                    >
                    <AuthBlock/>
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
                    <QuotaCard/>
                    <MenuBaseCardWrapper/>
                </motion.div>
                <Version/>
            </div>
        </div>
    )
})

