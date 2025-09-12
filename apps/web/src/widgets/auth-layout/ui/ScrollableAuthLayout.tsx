import Image from "next/image";
import { CircleBackButton } from "@/shared/ui/back-button/ui/CircleBackButton";

interface ScrollableAuthLayoutProps {
    title: string;
    children: React.ReactNode;
    altText: string;
    backUrl?: string;
}

export const ScrollableAuthLayout = ({ title, children, altText, backUrl }: ScrollableAuthLayoutProps) => {
    return (
        <div className="bg-white h-screen flex flex-col">
            <div className="absolute top-0 left-0 w-full h-screen bg-gradient-to-br from-accent-green via-emerald-500 to-accent-lightgreen">
                <Image
                    src="/images/fresh.png"
                    alt={altText}
                    fill
                    className="object-cover"
                    priority
                />
                <CircleBackButton backUrl={backUrl} />
            </div>
            
            <div className="flex-1 min-h-24"></div>
            
            <div className="px-6 py-8 bg-white rounded-t-4xl relative z-10 shadow-2xl max-h-[75vh] overflow-hidden flex flex-col">
                <div className="w-full max-w-md mx-auto flex flex-col h-full">
                    <h1 className="text-gray-900 text-3xl font-semibold text-center mb-6 font-sans">
                        {title}
                    </h1>
                    
                    <div className="flex-1 overflow-y-auto pr-2">
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );
};
