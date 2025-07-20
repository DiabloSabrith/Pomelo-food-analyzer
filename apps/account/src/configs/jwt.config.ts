import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModuleAsyncOptions } from '@nestjs/jwt';

export const getJwtConfig = (): JwtModuleAsyncOptions => ({
    imports: [ConfigModule],
    inject: [ConfigService],
    useFactory: (configService: ConfigService) => {
        const secret = configService.get('ACCESS_TOKEN_SECRET');
        const expiration = configService.get('ACCESS_TOKEN_EXPIRATION');

        if (!secret) throw new Error('JWT_SECRET is not defined');

        return {
            secret,
            signOptions: { expiresIn: expiration },
        };
    },
});