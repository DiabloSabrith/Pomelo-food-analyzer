'use client';

import { Button } from "@heroui/button";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { FaArrowLeft } from "react-icons/fa";
import { ROUTES } from "@/shared/consts/routes";

interface AuthBackgroundProps {
    alt: string;
}

export const AuthBackground = ({ alt }: AuthBackgroundProps) => {
    const router = useRouter();

    return (
        <div className="absolute top-0 left-0 w-full h-screen bg-gradient-to-br from-accent-green via-emerald-500 to-accent-lightgreen">
            <Image
                src="/images/fresh.png"
                alt={alt}
                fill
                className="object-cover"
                priority
            />
            <Button 
                isIconOnly
                onPress={() => router.push(ROUTES.HOME)}
                variant="flat"
                className="absolute top-6 left-6 w-14 h-14 bg-gray-600/30 backdrop-blur-lg border border-white/40 shadow-lg active:scale-95 active:bg-white/35 transition-all duration-150 z-50"
                radius="full"
            >
                <FaArrowLeft className="text-white text-lg drop-shadow-md" />
            </Button>
        </div>
    );
};
