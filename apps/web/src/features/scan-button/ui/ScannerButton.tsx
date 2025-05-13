'use client';

import { useScannerButtonContext } from "@/features/scan-button/context/ScannerButtonContext";
import { ROUTES } from "@/shared/constants";
import { usePathname } from "next/navigation";
import { FC, MouseEvent } from 'react';
import { FaCamera } from "react-icons/fa6";
import { twJoin } from "tailwind-merge";

export const ScannerButton: FC<{isActive: boolean}> = ({
    isActive
}) => {
    const pathname = usePathname()
    const { handleClick } = useScannerButtonContext();

    const onClickHandler = (e: MouseEvent<HTMLButtonElement>) => {
        // e.preventDefault();
        if (pathname != ROUTES.SCANNER) return;

        // Handle click only if it's scanner page
        handleClick();
    }

    return (
        <button
            className={twJoin(
                isActive
                    ? "size-24"
                    : "size-16",
                'relative bg-red-500/0 rounded-full transition-all duration-100',
                'flex items-center justify-center',
                'cursor-pointer active:scale-90 will-change-transform',
            )}
            onClick={onClickHandler}
        >
            {/*<div className={twJoin(*/}
            {/*    isActive ? "opacity-100" : "opacity-0",*/}
            {/*    "transition-opacity duration-500",*/}
            {/*    "blur-lg",*/}
            {/*    "bg-conic-90 from-amber-200 via-violet-600 to-sky-900",*/}
            {/*    "absolute inset-3 animate-spin rounded-full"*/}
            {/*)}></div>*/}

            <div className="div bg-white rounded-full absolute inset-0"></div>

            <div className={twJoin(
                isActive ? "opacity-100" : "opacity-0",
                "transition-opacity duration-1000",
                "border-5 border-white",
                "bg-gradient-to-br from-green-200/20 via-green-400/20 to-purple-700/20",
                "absolute inset-0 animate- rounded-full"
            )}></div>

            <FaCamera className={twJoin(
                "size-10 z-50 transition-opacity duration-200",
                isActive ? "opacity-0" : "opacity-100"
            )}/>
        </button>
    );
}