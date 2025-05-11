export const ROUTES = {
    HOME: '/',
    NEW_SCAN: '/scan',
    SCAN_DETAILS: (scanId: string) => `/scans/${scanId}`,
} as const;