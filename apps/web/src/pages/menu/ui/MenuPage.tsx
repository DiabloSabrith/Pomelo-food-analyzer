"use client" // need dor framer motion
import { motion } from "framer-motion"

import { Version } from "@/shared/ui/layout/Version"
import { QuotaCard } from "./Cards/QuotaCard"
import { AuthBlock } from "./AuthBlock"
import { SubscriptionAd } from "./SubscriptionAd"
import { DietSettingsCard } from "./Cards/DietSettingsCard"
import { GlossaryCard } from "./Cards/GlossaryCard"
import { HelpCard } from "./Cards/HelpCard"
import { CommonCard } from "./Cards/CommonCard"

// Settings for animation showing boxes
export const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
}

export const MenuPage = () => {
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

                { /* Subscription Ad */}
                <motion.div variants={container} initial="hidden" animate="show" className="mb-6 rounded-2xl bg-gradient-to-r from-[color:var(--color-accent-green)] to-[color:var(--color-accent-lightgreen)] shadow-xl">
                    <SubscriptionAd/>
                </motion.div>

                {/* Widgets Grid */}
                <motion.div variants={container} initial="hidden" animate="show" className="grid gap-2 grid-cols-2 grid-rows-auto">
                    <CommonCard>
                        <QuotaCard/>
                    </CommonCard>

                    <CommonCard>
                        <DietSettingsCard/>
                    </CommonCard>

                    <CommonCard>
                        <GlossaryCard/>
                    </CommonCard>

                    <CommonCard>
                        <HelpCard/>
                    </CommonCard>
                </motion.div>
                <Version/>
            </div>
        </div>
    )
}

