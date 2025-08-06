export type JwtRefreshPayload = {
    sub: string;
    email: string;
    iat?: number;
    exp?: number;
}