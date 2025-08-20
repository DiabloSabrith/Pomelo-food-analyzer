export type JwtPayload = {
    sub: string;
    email: string;
    version: number;
    // TODO: impements roles
    // roles?: string;
    iat?: number;
    exp?: number;
}