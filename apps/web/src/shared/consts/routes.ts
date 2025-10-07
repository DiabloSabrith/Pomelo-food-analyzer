export const ROUTES = {
    HOME: '/',

    HISTORY      : '/history',
    SCANNER      : '/scanner',
    PROFILE      : '/profile',

    SUBSCRIPTION   : '/subscription',

    AUTH_LOGIN   : '/auth/login',
    AUTH_REGISTER: '/auth/register',
    AUTH_RESET_PASSWORD: '/auth/reset-password',
    AUTH_TERMS   : '/auth/terms',

    SCAN_DETAILS: (scanId: string) => `/scans/${scanId}`,
} as const;