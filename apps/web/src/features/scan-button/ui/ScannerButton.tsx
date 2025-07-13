'use client';

import { useScannerButtonContext } from "@/features/scan-button/context/ScannerButtonContext";
import { ROUTES } from "@/shared/consts";
import { usePathname } from "next/navigation";
import React, { FC, MouseEvent } from 'react';
import { FaCamera, FaEye, } from "react-icons/fa6";
import { ImSpinner2 } from "react-icons/im";
import { twJoin } from "tailwind-merge";
import { Tooltip } from "./Tooltip";

import './gradient-animation.scss';

export const ScannerButton: FC<{ isActive: boolean }> = ({
    isActive
}) => {
    const pathname = usePathname()
    const { handleClick, buttonType } = useScannerButtonContext();

    const onClickHandler = (e: MouseEvent<HTMLButtonElement>) => {
        if (pathname != ROUTES.SCANNER) return;

        // Handle click only if it's scanner page
        handleClick();
    }

    return (
        <button
            className={twJoin(
                isActive
                    ? "size-[110px]"
                    : "size-12 pointer-events-none",
                'relative rounded-full transition-all duration-100',
                'flex items-center justify-center',
                'cursor-pointer scale-100 active:scale-95',
            )}
            onClick={onClickHandler}
            disabled={
                buttonType == 'loading'
            }
        >
            {/*<div className={twJoin(*/}
            {/*    isActive ? "opacity-100" : "opacity-0",*/}
            {/*    "transition-opacity duration-500",*/}
            {/*    "blur-lg",*/}
            {/*    "bg-conic-90 from-amber-200 via-violet-600 to-sky-900",*/}
            {/*    "absolute inset-3 animate-spin rounded-full"*/}
            {/*)}></div>*/}

            {/* Solid white blob */}
            <div className="bg-white rounded-full absolute inset-0"></div>

            <FaCamera className={twJoin(
                "size-10 z-30 transition-opacity ease-in duration-200",
                isActive ? "opacity-0" : "opacity-100"
            )}/>

            {/* Active Button */}
            <div className={twJoin(
                "transition-opacity duration-1000 absolute inset-0 bg-white rounded-full",
                isActive ? "opacity-100" : "opacity-0"
            )}>

                {/* ----- Capture-photo ----- */}
                {buttonType === 'capture-photo' && isActive && <Tooltip
                    content="Сделайте чёткое фото состава"
                >
                    <div className={twJoin(
                        // "bg-gradient-to-br from-green-200/20 via-green-400/20 to-purple-700/20",
                        "bg-accent-green bg-capture",
                        "absolute inset-2 rounded-full z-20",
                    )}/>
                </Tooltip>}

                {/* ----- Scan-photo ----- */}
                {buttonType === 'scan-photo' && isActive && <Tooltip
                    content="Если состав виден чётко, можно начать анализ"
                >
                    <div className={twJoin(
                        "absolute inset-2 rounded-full",
                        "bg-accent-coral bg-scan flex-center",
                    )}>
                        <FaEye className={twJoin(
                            "size-12 z-30 text-primary-white",
                        )}/>
                    </div>
                </Tooltip>}

                {/* ----- Enter-text ----- */}
                {buttonType === 'enter-text' && isActive && <Tooltip
                    content="Введите состав продукта"
                >
                    <div className={twJoin(
                        // "bg-gradient-to-br from-green-200/20 via-green-400/20 to-purple-700/20",
                        "bg-accent-green bg-capture",
                        "absolute inset-2 rounded-full z-20",
                    )}/>
                </Tooltip>}

                {/* ----- Scan-text ----- */}
                {buttonType === 'scan-text' && isActive && <Tooltip
                    content="Можно начинать анализ"
                >
                    <div className={twJoin(
                        "absolute inset-2 rounded-full",
                        "bg-accent-coral bg-scan flex-center",
                    )}>
                        <FaEye className={twJoin(
                            "size-12 z-30 text-primary-white",
                        )}/>
                    </div>
                </Tooltip>}

                {/* ----- Loading ----- */}
                {buttonType === 'loading' && isActive && <div className={twJoin(
                    "absolute inset-2 rounded-full flex-center",
                    "bg-zinc-700 bg-loading"
                )}>
                    <ImSpinner2 className={twJoin(
                        "size-10 z-30 animate-spin text-white",
                    )}/>
                </div>}

                {/* ----- Cancel ----- */}
                {buttonType === 'cancel' && isActive && <div className={twJoin(
                    "absolute inset-2 rounded-full flex-center",
                )}>
                    X
                </div>}

            </div>
        </button>
    );
}