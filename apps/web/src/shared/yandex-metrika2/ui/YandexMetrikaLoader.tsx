'use client'
import { yandexMetrikaConfig } from "@/shared/yandex-metrika/config";
import { YandexMetrikaInitParameters } from "@/shared/yandex-metrika/model/types";
import Script from "next/script";
import React, { FC, PropsWithChildren } from 'react';

const initParameters: YandexMetrikaInitParameters = {
    clickmap:true,
    trackLinks:true,
    accurateTrackBounce:true,
    webvisor:true,
    ecommerce:"dataLayer",
}

export const YandexMetrikaLoader: FC<PropsWithChildren> = ({children}) => {
    // // const metrika = useMetrika()
    //
    // // Watch url and send navigation events to metrica
    // const pathname = usePathname();
    // const searchParams = useSearchParams();
    // useEffect(() => {
    //     const url = `${pathname}?${searchParams}`;
    //     console.log(window.ym)
    //     window.ym(yandexMetrikaConfig.id, 'hit', url);
    // }, [pathname, searchParams]);
    //
    // console.log(window.ym)
    //
    // if (!yandexMetrikaConfig.isActive) return;
    console.log(123123123)

    return (
        <>
            <Script
                id="yandex-metrica"
                strategy="afterInteractive"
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
            {/*{children}*/}
        </>
    );
}