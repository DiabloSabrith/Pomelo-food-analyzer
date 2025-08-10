import { ConfigService } from '@nestjs/config';

export const getJwtPasswordResetConfig = (configService: ConfigService) => {
    const secret = configService.get<string>('PASSWORD_RESET_TOKEN_SECRET');

    if (!secret) throw new Error('PASSWORD_RESET_TOKEN_SECRET is not defined');

    return {
        secret,
    };
}