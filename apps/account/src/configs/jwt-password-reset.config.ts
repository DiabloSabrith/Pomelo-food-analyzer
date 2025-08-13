import { ConfigService } from '@nestjs/config';

export const getJwtPasswordResetConfig = (configService: ConfigService) => {
    const secret = configService.get<string>('PASSWORD_RESET_TOKEN_SECRET');
    const resetUrl = configService.get<string>('PASSWORD_RESET_URL');

    if (!secret) throw new Error('PASSWORD_RESET_TOKEN_SECRET is not defined');
    if (!resetUrl) throw new Error('PASSWORD_RESET_URL is not defined');

    return {
        secret,
        resetUrl
    };
}