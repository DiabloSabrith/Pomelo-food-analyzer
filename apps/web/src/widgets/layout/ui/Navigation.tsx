'use client';
import {useState} from "react";
import {twJoin} from "tailwind-merge";

import './Navigation.scss';

export function Navigation() {
    const [active, setActive] = useState("home");

    const navItems = [
        {name: "home", icon: 1},
        {name: "search", icon: 2},
        {name: "cart", icon: 3},
    ];

    return (
        <div className={twJoin(
            "fixed bottom-2 left-2 right-2 bg-white/40 z-10 h-20",
            "rounded-3xl shadows-xl",
            // "flex items-center justify-between",
        )}>
            <div className="relative w-full h-full z-10">

                <div className="liquid-container h-full">
                    <div className="liquid liquid-2 circle rounded-full size-24 -translate-y-4 mx-auto relative overflow-hidden z-20"></div>

                    <div className="absolute inset-0 overflow-hidden">
                        <div className="liquid liquid-1 w-1/2 h-1/2 mx-auto"></div>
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
                    "/>
                    </filter>
                </svg>
            </div>

            {/*<div className="circle absolute size-18 rounded-full left-1/2 -translate-x-1/2 bg-lime-400 z-10">*/}

            {/*</div>*/}
        </div>
    );
}
