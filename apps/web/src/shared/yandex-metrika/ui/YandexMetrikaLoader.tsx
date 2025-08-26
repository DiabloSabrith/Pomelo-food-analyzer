import { yandexMetrikaConfig } from "@/shared/yandex-metrika/config";
import { useMetrika } from "@/shared/yandex-metrika/lib/use-metrika";
import { YandexMetrikaFunction, YandexMetrikaInitParameters } from "@/shared/yandex-metrika/model/types";
import { usePathname, useSearchParams } from "next/navigation";
import Script from "next/script";
import React, { FC, useEffect } from 'react';

const initParameters: YandexMetrikaInitParameters = {
    clickmap:true,
    trackLinks:true,
    accurateTrackBounce:true,
    webvisor:true,
    ecommerce:"dataLayer",
}

export const YandexMetrikaLoader: FC<{onLoad: (ym: YandexMetrikaFunction) => void}> = ({onLoad}) => {
    const metrika = useMetrika()

    // Watch url and send navigation events to metrica
    const pathname = usePathname();
    const searchParams = useSearchParams();
    useEffect(() => {
        const url = `${pathname}?${searchParams}`;
        metrika?.(yandexMetrikaConfig.id, 'hit', url);
    }, [pathname, searchParams, metrika]);

    console.log(metrika)

    if (!yandexMetrikaConfig.isActive) return;

    return (
        <>
            <Script
                id="yandex-metrica"
                strategy="afterInteractive"
                onLoad={() => {
                    console.log('metrika loaded', window.ym)
                    if (typeof window !== "undefined" && typeof window.ym === "function") {
                        onLoad(window.ym);
                    }
                }}
            >
                {`
                    <!-- Yandex.Metrika counter -->
                    (function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
                    m[i].l=1*new Date();
                    for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
                    k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})
                    (window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym");
    
                    ym(${yandexMetrikaConfig.id}, "init", ${JSON.stringify(initParameters)});
                    <!-- /Yandex.Metrika counter -->
                `}
            </Script>
            <noscript>
                <div>
                    <img
                        src={`https://mc.yandex.ru/watch/${yandexMetrikaConfig.id}`}
                        style={{ position: "absolute", left: "-9999px;" }}
                        alt=""
                    />
                </div>
            </noscript>
        </>
    );
}