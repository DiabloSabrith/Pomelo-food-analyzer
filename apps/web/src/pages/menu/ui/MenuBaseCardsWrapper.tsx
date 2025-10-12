"use client"

import { Card, CardHeader } from "@heroui/react"
import Link from "next/link"
import { FC } from "react"
import { item, widgets } from "../models"
import { motion } from "framer-motion"
import { MenuBaseCard } from "./Cards/MenuBaseCard"
import { CardSkeleton } from "./CardSkeleton"
import { useAuthStore } from "@/entities/auth"

export const MenuBaseCardWrapper : FC = ( ) => {
    const authStore = useAuthStore()
    return (
        <>
        {widgets.map((widget) => (
            <motion.div key={widget.id} variants={item}>
                {authStore.isLoading ? (
                    <CardSkeleton/>
                ) : (
                    <MenuBaseCard {...widget} />
                )}
            </motion.div>
        ))}
     </>   
    )
}