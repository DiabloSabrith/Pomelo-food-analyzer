import { MailerService } from '@nestjs-modules/mailer';
import { Injectable } from '@nestjs/common';

@Injectable()
export class MailService {
    constructor(private readonly mailerService: MailerService) {
    }

    async sendConfirmEmail(email: string, confirmUrl: string) {
        try {
            await this.mailerService.sendMail({
                to      : email,
                subject : 'Подтвердите вашу почту | Pomelo — Анализ состава продуктов',
                template: 'confirm-email',
                context : {
                    confirmUrl,
                    year: new Date().getFullYear(),
                },
                text    : `Привет!
Молодец, что используешь Pomelo и следишь за своим здоровьем!
Чтобы подтвердить почту, перейди по этой ссылке: ${confirmUrl}

Pomelo — Анализ состава продуктов © ${new Date().getFullYear()}`
            });
        } catch (error) {
            console.log('Error sending confirmation email:', error);
        }
    }

    async sendResetPassword(email: string, resetUrl: string) {
        try {
            await this.mailerService.sendMail({
                to      : email,
                subject : 'Сброс пароля | Pomelo — Анализ состава продуктов',
                template: 'reset-password',
                context : {
                    resetUrl,
                    year: new Date().getFullYear(),
                },
                text    : `Привет!
Вот твоя ссылка для сброса пароля в Pomelo: ${resetUrl}

Pomelo — Анализ состава продуктов © ${new Date().getFullYear()}`
            });
        } catch (error) {
            console.log('Error sending password reset email:', error);
        }
    }
}
