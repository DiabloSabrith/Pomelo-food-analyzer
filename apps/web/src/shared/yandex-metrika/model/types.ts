declare global {
    interface Window {
        ym: (id: number, action: string, ...args: any[]) => void;
    }
}

export type YandexMetrikaInitParameters = {
    accurateTrackBounce?: boolean | number;
    childIframe?: boolean;
    clickmap?: boolean;
    defer?: boolean;
    ecommerce?: boolean | string | [];
    params?: unknown | [];
    userParams?: unknown;
    trackHash?: boolean;
    trackLinks?: boolean;
    trustedDomains?: string[];
    type?: number;
    webvisor?: boolean;
    triggerEvent?: boolean;
    sendTitle?: boolean;
};

export type YandexMetrikaAction = 'reachGoal' | 'params' | 'extLink' | 'file' | 'hit' | 'notBounce' | 'replacePhones' | 'getClientID';

export type YandexMetrikaFunction = (id: number, action: YandexMetrikaAction, ...args: any[]) => void;
