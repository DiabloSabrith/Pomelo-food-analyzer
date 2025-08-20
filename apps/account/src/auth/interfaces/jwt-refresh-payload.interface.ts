export type JwtRefreshPayload = {
    sub: string;
    email: string;
    version: number;
    iat?: number;
    exp?: number;
}