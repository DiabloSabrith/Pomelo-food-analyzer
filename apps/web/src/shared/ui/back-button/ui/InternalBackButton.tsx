'use client';

import { Button } from "@heroui/button";
import { FaArrowLeft } from "react-icons/fa";
import { useBackButton } from "../lib/use-back-button";

interface PlugInButtonProps {
    backUrl?: string;
    fallbackUrl?: string;
    className?: string;
}

export const InternalBackButton = ({ 
    backUrl, 
    fallbackUrl,
    className = " w-14 h-14 backdrop-blur-lg border border-white/40 shadow-lg active:scale-95 active:bg-white/35 transition-all duration-150 z-50"
}: PlugInButtonProps) => {
    const { handleBack } = useBackButton({ backUrl, fallbackUrl });

    return (
        <Button 
            isIconOnly
            onPress={handleBack}
            variant="flat"
            className={className}
            radius="full"
            aria-label="Назад"
        >
            <FaArrowLeft className="text-white text-lg drop-shadow-md fill-title-black" />
        </Button>
    );
};
