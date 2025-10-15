export const ROUTES = {
    HOME: '/',
    HOME2: '/home',

    HISTORY      : '/history',
    SCANNER      : '/scanner',
    PROFILE      : '/profile',
    MENU         : '/menu',

    SUBSCRIPTION   : '/subscription',

    DIET_SETTINGS  : '/diet-settings',
    GLOSSARY       : '/glossary',
    HELP           : '/help',

    AUTH_LOGIN   : '/auth/login',
    AUTH_REGISTER: '/auth/register',
    AUTH_RESET_PASSWORD: '/auth/reset-password',
    AUTH_TERMS   : '/auth/terms',

    SCAN_DETAILS: (scanId: string) => `/scans/${scanId}`,
} as const;