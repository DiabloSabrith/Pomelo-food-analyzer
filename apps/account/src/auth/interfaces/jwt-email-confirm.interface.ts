export type JwtEmailConfirmPayload = {
    sub: string;
    iat?: number;
    exp?: number;
}