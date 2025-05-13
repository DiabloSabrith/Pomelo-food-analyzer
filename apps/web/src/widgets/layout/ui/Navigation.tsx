'use client';
import { useState } from "react";
import { twJoin } from "tailwind-merge";

import './Navigation.scss';

export function Navigation() {
    const [active, setActive] = useState("home");

    const navItems = [
        { name: "home", icon: 1 },
        { name: "search", icon: 2 },
        { name: "cart", icon: 3 },
    ];

    return (
        <nav className={twJoin(
            "bottom-navigation",
            "fixed bottom-2 left-2 right-2 bg-white z-10 h-16",
            "rounded-3xl shadows-",
            // "flex items-center justify-between",
        )}>
            <div className="liquid-wrapper">
                <div className="liquid-container">
                    <div className={twJoin(
                        "liquid liquid-1 circle",
                        "mx-auto",
                        "rounded-full size-32 -translate-y-4 hover:size-20 hover:-translate-y-20",
                        "ease-in-out transition-all duration-400 shadow-3xl"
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

            {/*<div className="circle absolute size-18 rounded-full left-1/2 -translate-x-1/2 bg-lime-400 z-10">*/}

            {/*</div>*/}
        </nav>
    );
}
