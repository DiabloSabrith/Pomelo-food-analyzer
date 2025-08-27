import Script from "next/script";
import { FC, PropsWithChildren } from 'react';

export const YandexMetrikaLoader: FC<PropsWithChildren> = ({ children }) => {
    return (
        <>
            <Script>
                {`
                <!-- Yandex.Metrika counter -->
                (function(m,e,t,r,i,k,a){
                    m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
                    m[i].l=1*new Date();
                    for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
                    k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)
                })(window, document,'script','https://mc.yandex.ru/metrika/tag.js?id=103865590', 'ym');

                ym(103865590, 'init', {defer:true, webvisor:true, clickmap:true, ecommerce:"dataLayer", accurateTrackBounce:true, trackLinks:true});
                <!-- /Yandex.Metrika counter -->
                `}
            </Script>
            <noscript>
                <div>
                    <img src="https://mc.yandex.ru/watch/103865590" style={{ position: 'absolute', left: '-9999px' }} alt=""/>
                </div>
            </noscript>

            {children}
        </>
    );
}