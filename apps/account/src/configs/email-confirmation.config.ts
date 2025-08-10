import { ConfigService } from '@nestjs/config';

export const getEmailConfirmationConfig = (configService: ConfigService) => {
    const secret = configService.get<string>('EMAIL_CONFIRM_TOKEN_SECRET');
    const confirmUrl = configService.get<string>('EMAIL_CONFIRM_URL');

    if (!secret) throw new Error('EMAIL_CONFIRM_TOKEN_SECRET is not defined');
    if (!confirmUrl) throw new Error('EMAIL_CONFIRM_URL is not defined');

    return {
        secret,
        confirmUrl,
    };
}