import { yandexMetrikaConfig } from "@/shared/yandex-metrika/config";
import { getYandexMetrikaScript } from "@/shared/yandex-metrika/lib";
import { FC } from 'react';

/**
 * Render this component in default <head> component (not <Head> from next.js)
 * to make window.ym initialized globally.
 */
export const YandexMetrikaLoader: FC = () => {
    return (
        <>
            <script
                dangerouslySetInnerHTML={{
                    __html: getYandexMetrikaScript(),
                }}
            />
            <noscript>
                <div>
                    <img src={`https://mc.yandex.ru/watch/${yandexMetrikaConfig.id}`} style={{ position: 'absolute', left: '-9999px' }} alt=""/>
                </div>
            </noscript>
        </>
    );
}