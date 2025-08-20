import { ConfigService } from '@nestjs/config';

export const getJwtConfig = (configService: ConfigService) => {
    const secret = configService.get<string>('ACCESS_TOKEN_SECRET');
    const expiration = configService.get<string>('ACCESS_TOKEN_EXPIRATION');

    if (!secret) throw new Error('ACCESS_TOKEN_SECRET is not defined');
    if (!expiration) throw new Error('REFRESH_TOKEN_SECRET is not defined');

    return {
        secret,
        expiration,
    };
}