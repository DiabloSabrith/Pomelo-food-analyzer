import { Navigation } from "@/widgets/layout/ui/Navigation";
import { FC, ReactNode } from 'react';

export const Layout: FC<{children: ReactNode}> = ({children}) => {

    return (
        <div className="relative h-screen w-screen bg-gray-300">
            <main className="h-screen w-screen overflow-x-hidden overflow-y-scroll ">
                {children}
            </main>

            <Navigation />
        </div>
    );
}