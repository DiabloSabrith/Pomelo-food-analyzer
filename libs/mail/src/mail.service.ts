import { MailerService } from '@nestjs-modules/mailer';
import { Injectable } from '@nestjs/common';

@Injectable()
export class MailService {
    constructor(private readonly mailerService: MailerService) {}

    async sendConfirmEmail(email: string, confirmUrl: string) {
        await this.mailerService.sendMail({
            to: email,
            subject: 'Подтвердите вашу почту | Pomelo — Анализ состава продуктов',
            template: 'confirm-email',
            context: {
                confirmUrl,
                year: new Date().getFullYear(),
            },
        });
    }

    async sendResetPassword(email: string, resetUrl: string) {
        await this.mailerService.sendMail({
            to: email,
            subject: 'Сброс пароля | Pomelo — Анализ состава продуктов',
            template: 'reset-password',
            context: {
                resetUrl,
                year: new Date().getFullYear(),
            },
        });
    }
}
