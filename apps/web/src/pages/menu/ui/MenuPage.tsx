import { observer } from "mobx-react-lite"
import { motion } from "framer-motion"
import Link from "next/link"
import { container } from "../models"
import { ROUTES } from "@/shared/consts"
import { Version } from "@/shared/ui/layout/Version"
import { QuotaCard } from "./Cards/QuotaCard"
import {MenuBaseCardWrapper } from "./MenuBaseCardsWrapper"
import { AuthBlock } from "./AuthBlock"
import { SubscriptionAd } from "./SubscriptionAd"
import { DietSettingsCard } from "./Cards/DietSettingsCard"
import { GlossaryCard } from "./Cards/GlossaryCard"
import { HelpCard } from "./Cards/HelpCard"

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
                    <SubscriptionAd/>
                </motion.div>

                {/* Widgets Grid */}
                <motion.div variants={container} initial="hidden" animate="show" className="grid gap-2 grid-cols-2 grid-rows-auto">
                    <QuotaCard/>
                    <DietSettingsCard/>
                    <GlossaryCard/>
                    <HelpCard/>
                </motion.div>
                <Version/>
            </div>
        </div>
    )
})

