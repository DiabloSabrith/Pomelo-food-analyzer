'use client';
import { ROUTES } from "@/shared/constants";
import { Link } from "@heroui/react";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { FaCamera, FaListUl, FaUser } from "react-icons/fa6";
import { twJoin } from "tailwind-merge";

import './Navigation.scss';

export function Navigation() {
    const pathname = usePathname();

    const navItems = [
        {
            title: "История",
            link : ROUTES.HISTORY,
            component: () => <FaListUl className="size-7" />
        },
        {
            title: "Сканнер",
            link : ROUTES.SCANNER,
            component: () => <FaCamera className="size-10" />
        },
        {
            title: "Профиль",
            link : ROUTES.HOME,
            component: () => <FaUser className="size-7" />
        }
    ];

    const centerIndex = Math.floor(navItems.length / 2);

    const getActiveIndex = useCallback(() => {
        const index = navItems.findIndex((item) => item.link == pathname);
        return index !== -1 ? index : null;
    }, [navItems, pathname]);
    const [active, setActive] = useState<null | number>(getActiveIndex());

    useEffect(() => {
        setActive(getActiveIndex());
    }, [navItems, pathname]);

    return (
        <nav className={twJoin(
            "bottom-navigation",
            "fixed bottom-2 left-2 right-2 bg-white z-10 h-16",
            "rounded-3xl shadows-3xl",
            // "flex items-center justify-between",
        )}>
            {/* Liquid effect */}
            <div className="liquid-wrapper pointer-events-none">
                <div className="liquid-container">
                    <div className={twJoin(
                        "liquid liquid-1",
                        "mx-auto rounded-full",
                        "ease-in-out transition-all duration-400 shadow-3xl will-change-transform",
                        active == 1
                            ? "size-24 -translate-y-22"
                            : "size-32 -translate-y-4"
                    )}></div>

                    <div className="absolute inset-0 overflow-hidden">
                        <div className="liquid liquid-2 w-64 h-1/2 mx-auto"></div>
                    </div>
                </div>

                <svg>
                    <filter id="liquid-svg">
                        <feGaussianBlur in="SourceGraphic" stdDeviation="10"/>
                        <feColorMatrix values="
                            1 0 0 0 0
                            0 1 0 0 0
                            0 0 1 0 0
                            0 0 0 20 -10
                            "
                        />
                    </filter>
                </svg>
            </div>

            {/* Links */}
            <ul className="relative w-full h-full flex items-center justify-evenly gap-3">
                {navItems.map((item, i) => (
                    <li
                        key={i}
                        className="w-16 cursor-pointer"
                    >
                        <Link
                            href={item.link}
                            className="flex flex-col justify-center items-center text-center pt-5 text-lime-600"
                        >
                            <span className={twJoin(
                                "mb-1 duration-500 pointer-events-none select-none",
                                (active == i && active !== centerIndex) && "-mt-4 text-lime-500",
                                (active == i && active === centerIndex) && "-mt-34 text-lime-500"
                            )}>
                                {item.component()}
                            </span>

                            <span className={twJoin(
                                "will-change-transform pointer-events-none select-none duration-700",
                                i === centerIndex ? "text-lg" : "text-xs",
                                active == i
                                    ? (active !== centerIndex
                                            ? "translate-y-0 opacity-100"
                                            : "translate-y-9 font-bold opacity-100"
                                    )
                                    : "opacity-0 translate-y-5"
                            )}>
                                {item.title}
                            </span>

                        </Link>
                    </li>
                ))}
            </ul>
        </nav>
    );
}
