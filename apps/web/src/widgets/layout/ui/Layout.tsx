import { Navigation } from "@/widgets/layout/ui/Navigation";
import { FC, ReactNode } from 'react';

export const Layout: FC<{children: ReactNode}> = ({children}) => {

    return (
        <div className="h-screen w-screen bg-red-500">
            <main>
                {children}
            </main>

            <Navigation />
        </div>
    );
}