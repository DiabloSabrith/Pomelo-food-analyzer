import { CircleBackButton } from "@/shared/ui/back-button/ui/CircleBackButton";
import Image from "next/image";
import { twJoin } from "tailwind-merge";

interface AuthLayoutProps {
    title: string;
    description?: string;
    children: React.ReactNode;
    backUrl?: string;
    isScrollable?: boolean;
}

export const AuthLayout = ({ 
    title, 
    description, 
    children, 
    backUrl,
    isScrollable = false 
}: AuthLayoutProps) => {

    return (
        <div className={twJoin(
            "flex flex-col pt-24 h-screen"
        )}>
            <div className="absolute top-0 left-0 w-full h-screen bg-gradient-to-br from-primary-green via-emerald-500 to-background-lightgreen">
                <Image
                    src="/images/fresh.png"
                    alt=""
                    fill
                    className="object-cover"
                    priority
                    fetchPriority="high"
                />

                <CircleBackButton backUrl={backUrl} />
            </div>
            
            <div className="flex-1"></div>
            
            <div className={twJoin(
                "px-6 pt-8 pb-10 bg-white rounded-t-4xl relative z-10 shadow-2xl container-mobile",
                isScrollable && "overflow-y-scroll"
            )}>
                <div className="w-full max-w-md mx-auto">
                    <h1 className="text-gray-900 text-3xl font-semibold text-center mb-4 font-sans">
                        {title}
                    </h1>
                    {description && (
                        <p className="text-gray-600 text-center text-sm mb-8 text-pretty leading-tight">
                            {description}
                        </p>
                    )}
                    {children}
                </div>
            </div>
        </div>
    );
};
