import { ConfigService } from '@nestjs/config';

export const getJwtRefreshConfig = (configService: ConfigService) => {
    const secret = configService.get<string>('REFRESH_TOKEN_SECRET');
    const expiration = configService.get<string>('REFRESH_TOKEN_EXPIRATION');

    if (!secret) throw new Error('REFRESH_TOKEN_SECRET is not defined');
    if (!expiration) throw new Error('REFRESH_TOKEN_SECRET is not defined');

    return {
        secret,
        expiration,
    };
}