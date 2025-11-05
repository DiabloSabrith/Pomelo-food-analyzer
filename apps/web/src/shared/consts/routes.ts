export const siteUrl = process.env.NEXT_PUBLIC_WEB_URL || 'https://pomelo.colorbit.ru';

export const ROUTES = {
    HOME: '/',

    HOME_FAQ          : '/#faq',
    HOME_DOWNLOAD     : '/#download',
    HOME_SUPPORT      : '/#footer',

    HISTORY: '/history',
    SCANNER: '/scanner',
    PROFILE: '/profile',
    MENU   : '/menu',

    SUBSCRIPTION: '/subscription',

    DIET    : '/diet',
    GLOSSARY: '/glossary',
    HELP    : '/help',

    AUTH_LOGIN         : '/auth/login',
    AUTH_REGISTER      : '/auth/register',
    AUTH_RESET_PASSWORD: '/auth/reset-password',
    AUTH_TERMS         : '/auth/terms',

    SCAN_DETAILS: (scanId: string) => `/scans/${scanId}`,

    SUPPORT: 'https://t.me/ColorKat',
    SOCIAL : {
        TIKTOK   : 'https://www.tiktok.com/@pomelo_app',
        VK       : 'https://vk.com/pomelo',
        INSTAGRAM: 'https://www.instagram.com/pomelo/',
    }
} as const;