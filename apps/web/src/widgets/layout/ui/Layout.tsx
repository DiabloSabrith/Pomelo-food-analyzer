import { Navigation } from "@/widgets/layout/ui/Navigation";
import { FC, ReactNode } from 'react';
import { twJoin } from "tailwind-merge";

export const Layout: FC<{children: ReactNode}> = ({children}) => {

    return (
        <div className={twJoin(
            "relative h-dvh w-dvw bg-layout",
        )}>
            <main className="h-dvh w-dvw overflow-x-hidden overflow-y-auto z-0">
                {children}
            </main>

            <Navigation />
        </div>
    );
}