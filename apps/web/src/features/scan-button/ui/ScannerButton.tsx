'use client';

import { useScannerButtonDeps } from "@/features/scan-button/deps";
import { ROUTES } from "@/shared/consts";
import { usePathname } from "next/navigation";
import React, { FC, MouseEvent } from 'react';
import { FaExclamation } from "react-icons/fa";
import { FaCamera, FaEye, } from "react-icons/fa6";
import { ImSpinner2 } from "react-icons/im";
import { twJoin } from "tailwind-merge";
import { Tooltip } from "./Tooltip";

import './gradient-animation.scss';

export const ScannerButton: FC<{ isActive: boolean }> = ({
    isActive
}) => {
    const pathname = usePathname()
    const { handleClick, buttonType } = useScannerButtonDeps();
    const isDisabled = buttonType == 'loading' || buttonType == 'disabled';

    const onClickHandler = (e: MouseEvent<HTMLButtonElement>) => {
        if (pathname != ROUTES.SCANNER || isDisabled) return;

        // Handle click only if it's scanner page
        handleClick();
    }

    return (
        <button
            className={twJoin(
                isActive ? "size-[110px]" : "size-12 pointer-events-none",
                'relative rounded-full transition-all duration-100',
                'flex items-center justify-center',
                'cursor-pointer scale-100 active:scale-95',
            )}
            onClick={onClickHandler}
            disabled={isDisabled}
            aria-label="Сканировать состав"
        >

            {/* Solid white blob */}
            <div className="bg-white rounded-full absolute inset-0"></div>

            {/* Inactive state - link with camera icon */}
            <FaCamera
                aria-hidden
                className={twJoin(
                    "size-10 z-30 transition-opacity ease-in duration-200",
                    isActive ? "opacity-0" : "opacity-100"
                )}
            />

            {/* Active Button */}
            <div className={twJoin(
                "transition-opacity duration-1000 absolute inset-0 bg-white rounded-full",
                isActive ? "opacity-100" : "opacity-0"
            )}>
                {isActive && <>
                    {/* ----- Capture-photo ----- */}
                    {buttonType === 'capture-photo' && <Tooltip
                        content="Сделайте чёткое фото состава"
                    >
                        <div className={twJoin(
                            // "bg-gradient-to-br from-green-200/20 via-green-400/20 to-purple-700/20",
                            "bg-primary-green bg-capture",
                            "absolute inset-2 rounded-full z-20",
                        )}/>
                    </Tooltip>}

                    {/* ----- Scan-photo ----- */}
                    {buttonType === 'scan-photo' && <Tooltip
                        content="Если состав виден чётко, можно начать анализ"
                    >
                        <div className={twJoin(
                            "absolute inset-2 rounded-full",
                            "bg-primary-coral bg-scan flex-center",
                        )}>
                            <FaEye className={twJoin(
                                "size-12 z-30 text-background-white",
                            )}/>
                        </div>
                    </Tooltip>}

                    {/* ----- Enter-text ----- */}
                    {buttonType === 'enter-text' && <Tooltip
                        content="Введите состав продукта"
                    >
                        <div className={twJoin(
                            // "bg-gradient-to-br from-green-200/20 via-green-400/20 to-purple-700/20",
                            "bg-primary-green bg-capture",
                            "absolute inset-2 rounded-full z-20",
                        )}/>
                    </Tooltip>}

                    {/* ----- Scan-text ----- */}
                    {buttonType === 'scan-text' && <Tooltip
                        content="Можно начинать анализ"
                    >
                        <div className={twJoin(
                            "absolute inset-2 rounded-full",
                            "bg-primary-coral bg-scan flex-center",
                        )}>
                            <FaEye className={twJoin(
                                "size-12 z-30 text-background-white",
                            )}/>
                        </div>
                    </Tooltip>}

                    {/* ----- Loading ----- */}
                    {buttonType === 'loading' && <div className={twJoin(
                        "absolute inset-2 rounded-full flex-center",
                        "bg-zinc-700 bg-loading"
                    )}>
                        <ImSpinner2 className={twJoin(
                            "size-10 z-30 animate-spin text-white",
                        )}/>
                    </div>}

                    {/* ----- Disabled ----- */}
                    {buttonType === 'disabled' && <div className={twJoin(
                        "absolute inset-2 rounded-full flex-center bg-primary-coral",
                    )}>
                        <FaExclamation className="size-10 text-white"/>
                    </div>}

                    {/* ----- Cancel ----- */}
                    {buttonType === 'cancel' && <div className={twJoin(
                        "absolute inset-2 rounded-full flex-center",
                    )}>
                        X
                    </div>}
                </>}

            </div>
        </button>
    );
}
