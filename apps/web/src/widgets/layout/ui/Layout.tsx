import { Navigation } from "@/widgets/layout/ui/Navigation";
import { FC, ReactNode } from 'react';

export const Layout: FC<{children: ReactNode}> = ({children}) => {

    return (
        <div className="relative h-screen w-screen bg-gray-300">
            <main>
                {children}
            </main>

            <Navigation />
        </div>
    );
}