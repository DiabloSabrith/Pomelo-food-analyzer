'use client';

import { Button } from "@heroui/button";
import { FaXmark } from "react-icons/fa6";
import { useBackButton } from "../lib/use-back-button";

interface CloseButtonProps {
    backUrl?: string;
    fallbackUrl?: string;
    className?: string;
}

export const CloseButton = ({
    backUrl,
    fallbackUrl,
    className = "absolute top-6 left-6 w-12 h-12 bg-white/10 backdrop-blur-md border border-white/20 shadow-lg active:scale-95 active:bg-white/20 transition-all duration-150 z-50"
}: CloseButtonProps) => {
    const { handleBack } = useBackButton({ backUrl, fallbackUrl });

    return (
        <Button
            isIconOnly
            onPress={handleBack}
            variant="flat"
            className={className}
            radius="full"
        >
            <FaXmark className="text-white text-2xl drop-shadow-md" />
        </Button>
    );
};

