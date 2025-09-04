import { getYandexMetrikaScript } from "@/shared/yandex-metrika/lib";
import Script from "next/script";
import { FC } from 'react';

/**
 * Init window.ym globally.
 * Use it in head script before other components render.
 */
export const YandexMetrikaLoader: FC = () => {
    return (
        <Script
            id="yandex-metrika"
            strategy="beforeInteractive"
            dangerouslySetInnerHTML={{
                __html: getYandexMetrikaScript(),
            }}
        />
    );
}