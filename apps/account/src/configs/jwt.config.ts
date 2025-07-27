import { ConfigService } from '@nestjs/config';
import { JwtModuleAsyncOptions } from '@nestjs/jwt';

export const jwtConfigFactory = (configService: ConfigService) => {
    const secret = configService.get<string>('ACCESS_TOKEN_SECRET');
    const expiration = configService.get<string|number>('ACCESS_TOKEN_EXPIRATION');

    if (!secret) throw new Error('JWT_SECRET is not defined');

    return {
        secret,
        signOptions: { expiresIn: expiration },
    };
}

export const getJwtConfig = (): JwtModuleAsyncOptions => ({
    inject: [ConfigService],
    useFactory: jwtConfigFactory,
});