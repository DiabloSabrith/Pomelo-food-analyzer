export type JwtPayload = {
    sub: string;
    email: string;
    // TODO: impements roles
    // roles?: string;
    iat?: number;
    exp?: number;
}