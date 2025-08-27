import { yandexMetrikaConfig } from "@/shared/yandex-metrika/config";
import { YandexMetrikaInitParameters } from "@/shared/yandex-metrika/model/types";

const initParameters: YandexMetrikaInitParameters = {
    defer              : true,
    clickmap           : true,
    trackLinks         : true,
    accurateTrackBounce: true,
    webvisor           : true,
    ecommerce          : "dataLayer",
}

export const getYandexMetrikaScript = () => {
    return `
    // Yandex metrika
    (function(m,e,t,r,i,k,a){
        m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
        m[i].l=1*new Date();
        for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
        k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)
    })(window, document,'script','https://mc.yandex.ru/metrika/tag.js?id=${yandexMetrikaConfig.id}', 'ym');

    ym(${yandexMetrikaConfig.id}, 'init', ${JSON.stringify(initParameters)});`
}