'use client';
import { useReachGoalCallback } from "@/shared/yandex-metrika/lib";
import { navItems } from "@/widgets/layout/model";
import { LiquidEffect } from "@/widgets/layout/ui/LiquidEffect";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { twJoin } from "tailwind-merge";

import './Navigation.scss';

export const getActiveIndex = (pathname: string | null) => {
    const index = navItems.findIndex((item) => item.link == pathname);
    return index !== -1 ? index : null;
};

export function Navigation() {
    const pathname = usePathname();
    const [active, setActive] = useState<null | number>(getActiveIndex(pathname));

    const reachGoal = useReachGoalCallback();
    reachGoal('view')

    const centerIndex = Math.floor(navItems.length / 2);

    useEffect(() => {
        setActive(getActiveIndex(pathname));
    }, [pathname]);

    return (
        <nav className={twJoin(
            "bottom-navigation h-[70px]",
            "fixed bottom-3 left-3 right-3 bg-white",
            "rounded-3xl shadow-2xl/80 drop-shadow-2xl",
        )}>
            <LiquidEffect active={active} />

            {/* Links */}
            <ul className="relative w-full h-full flex items-center justify-around gap-3 z-20">
                {navItems.map((item, i) => (
                    <li
                        key={i}
                        className="w-16 cursor-pointer"
                    >
                        <Link
                            prefetch={true}
                            href={item.link}
                            onNavigate={(e) => {
                                if (pathname === item.link) {
                                    e.preventDefault();
                                }
                            }}
                            className="flex flex-col justify-center items-center text-center pt-5 text-accent-green"
                        >
                            <span className={twJoin(
                                "select-none",
                                (i == centerIndex) ? "duration-500" : "duration-200",
                                (active == i && active !== centerIndex) && "-translate-y-2 drop-shadow-2xl drop-shadow-primary-dark",
                                (active == i && active === centerIndex) && "-translate-y-20"
                            )}>
                                {item.component({isActive: active == i})}
                            </span>

                            <span
                                className={twJoin(
                                    "select-none duration-300 text-primary-dark",
                                    i === centerIndex ? "text-lg" : "text-xs",
                                    active == i
                                        ? (active !== centerIndex
                                                ? "-translate-y-1.5 opacity-100"
                                                : "-translate-y-16 font-bold opacity-100"
                                        )
                                        : "opacity-0 translate-y-5"
                                )}
                            >
                                {item.title}
                            </span>
                        </Link>
                    </li>
                ))}
            </ul>
        </nav>
    );
}
