import { ConfigService } from '@nestjs/config';

export const getMailConfig = (configService: ConfigService) => {
    return {
        host    : configService.get('MAIL_HOST'),
        port    : configService.get<number>('MAIL_PORT'),
        // secure  : configService.get('MAIL_SECURE') === 'true',
        user    : configService.get('MAIL_USER'),
        password: configService.get('MAIL_PASSWORD'),
        from    : configService.get('MAIL_FROM'),
    }
}