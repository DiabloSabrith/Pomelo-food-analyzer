'use client';

import { useScanButtonContext } from "@/features/scan-button/context/ScanButtonContext";
import { ROUTES } from "@/shared/constants";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { FC } from 'react';
import { twJoin } from "tailwind-merge";

import circleImg from '../assets/circle.png';
import circle1Img from '../assets/circle_1.png';
import circle2Img from '../assets/circle_2.png';
import circle3Img from '../assets/circle_3.png';

import styles from './ScanButton.module.scss';

export const ScanButton: FC = () => {
    const pathname = usePathname()
    const {handleClick} = useScanButtonContext();

    const onClickHandler = () => {
        if (pathname != ROUTES.SCANNER) return;

        // Handle click only if it's scanner page
        handleClick();
    }

    return (
        <button className={twJoin(
            'relative', styles.siriBubble
        )}>
            sadasdsssssssssssssssssssssssssss
            <div
                className={twJoin(
                    "bg-[#373576] border-4 border-app",
                    "h-16 w-16 absolute -top-16",
                    "duration-500 rounded-full will-change-transform",
                )}
            >
                <div
                    className={twJoin(
                        styles.siriBubble,
                        "transition-opacity duration-500 ease-in-out",
                    )}
                >
                    <Image
                        src={circle1Img}
                        alt=""
                    />

                    <Image
                        src={circle2Img}
                        alt=""
                    />

                    <Image
                        src={circle3Img}
                        alt=""
                    />

                    <Image
                        src={circleImg}
                        alt=""
                    />
                </div>
            </div>

            <span>

            </span>
        </button>
    );
}