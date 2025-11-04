import { ROUTES, version } from "@/shared/consts"
import Link from "next/link"
import { FC } from "react"

export const Version : FC = () => {
    return (
        <div className="mt-10 flex justify-between items-center px-2">
            <Link href={ROUTES.AUTH_TERMS} className="text-muted-foreground">Условия использования</Link>

            <p className="text-muted-foreground text-sm">Версия {version}</p>
        </div>
    )
}