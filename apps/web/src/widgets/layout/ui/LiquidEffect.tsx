import React, { FC, memo } from 'react';
import { twJoin } from "tailwind-merge";

type LiquidEffectProps = {
    active: number | null;
}

export const LiquidEffect: FC<LiquidEffectProps> = memo(({active}) => {
    return (
        <div className="liquid-wrapper z-10 pointer-events-none">
            <div className="liquid-container">
                <div className={twJoin(
                    "liquid liquid-1 relative",
                    "mx-auto rounded-full shadow-xl",
                    "ease-in-out transition-all duration-400 shadow-3xl",
                    active == 1
                        ? "size-[109px] -translate-y-26"
                        // ? "size-24 -translate-y-22"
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
    );
});