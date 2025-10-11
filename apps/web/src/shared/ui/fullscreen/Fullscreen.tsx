'use client';

import { usePathname } from "next/navigation";
import { FC, PropsWithChildren, useEffect, useState } from 'react';

type FullscreenProps = PropsWithChildren;
let hasNavigated = false;
export const Fullscreen: FC<FullscreenProps> = ({ children }) => {
    const pathname = usePathname();
    const [shouldAnimate, setShouldAnimate] = useState(false);
    const [isReady, setIsReady] = useState(false);

    useEffect(() => {
        if (hasNavigated) {
            setShouldAnimate(true);
        }
        hasNavigated = true;
        setIsReady(true);
    }, [pathname]);

    useEffect(() => {
        const handleBeforeUnload = () => {
            hasNavigated = false;
        };
        window.addEventListener('beforeunload', handleBeforeUnload);
        return () => window.removeEventListener('beforeunload', handleBeforeUnload);
    }, []);

    return (
        <div
            className={`
        fixed inset-0 z-[9999] bg-white overflow-y-auto
        ${shouldAnimate ? 'animate-[slideUp_0.4s_cubic-bezier(0.4,0,0.2,1)]' : ''}
      `}
            style={{
                '@keyframes slideUp': {
                    from: { transform: 'translateY(100%)', opacity: 0 },
                    to  : { transform: 'translateY(0)', opacity: 1 }
                }
            } as any}
        >
            <div
                className={`
          transition-opacity duration-100
          ${isReady ? 'opacity-100' : 'opacity-0'}
        `}
            >
                {children}
            </div>
        </div>
    );
}