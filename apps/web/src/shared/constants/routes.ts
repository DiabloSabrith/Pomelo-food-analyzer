export const ROUTES = {
    HOME        : '/',

    HISTORY     : '/scanner-test',
    SCANNER     : '/scanner',
    PROFILE     : '/profile',

    SCAN_DETAILS: (scanId: string) => `/scans/${scanId}`,
} as const;