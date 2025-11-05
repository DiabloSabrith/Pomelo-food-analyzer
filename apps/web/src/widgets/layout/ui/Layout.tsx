import { Navigation } from "@/widgets/layout/ui/Navigation";
import { FC, ReactNode } from 'react';
import { twJoin } from "tailwind-merge";

export const Layout: FC<{children: ReactNode}> = ({children}) => {
    return (
        <div className={twJoin(
            "relative h-dvh w-dvw",
        )}>
            <main className="h-dvh w-dvw scroll-smooth overflow-x-hidden overflow-y-auto z-0">
                {children}
            </main>

            <Navigation />
        </div>
    );
}