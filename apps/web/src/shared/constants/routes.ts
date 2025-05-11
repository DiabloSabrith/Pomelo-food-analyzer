export const ROUTES = {
    HOME        : '/',
    SCANNER     : '/scanner',
    SCAN_DETAILS: (scanId: string) => `/scans/${scanId}`,
} as const;