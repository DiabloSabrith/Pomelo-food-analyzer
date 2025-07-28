import { ConfigService } from '@nestjs/config';

export const getJwtConfig = (configService: ConfigService) => {
    const secret = configService.get<string>('ACCESS_TOKEN_SECRET');
    const expiration = configService.get<string>('ACCESS_TOKEN_EXPIRATION');
    const secretRefresh = configService.get<string>('REFRESH_TOKEN_SECRET');
    const expirationRefresh = configService.get<string>('REFRESH_TOKEN_EXPIRATION');

    if (!secret) throw new Error('ACCESS_TOKEN_SECRET is not defined');
    if (!secretRefresh) throw new Error('REFRESH_TOKEN_SECRET is not defined');

    return {
        secret,
        secretRefresh,
        expiration,
        expirationRefresh,
        // signOptions: { expiresIn: expiration },
    };
}

// export const getJwtConfig = (): JwtModuleAsyncOptions => ({
//     inject: [ConfigService],
//     useFactory: jwtConfigFactory,
// });