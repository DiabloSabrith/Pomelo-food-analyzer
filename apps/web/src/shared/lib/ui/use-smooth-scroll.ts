"use client";

import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";

export default function SmoothScroll() {
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const handleHashScroll = () => {
        const hash = window.location.hash;
        if (hash) {
            const el = document.querySelector(hash);
            if (el) {
                el.scrollIntoView({ behavior: "smooth" });
            }
        }
    };

    useEffect(() => {
        // If pathname or searchParams change
        handleHashScroll();

        // If change hash
        window.addEventListener("hashchange", handleHashScroll);
        return () => {
            window.removeEventListener("hashchange", handleHashScroll);
        };
    }, [pathname, searchParams]);

    return null;
}
