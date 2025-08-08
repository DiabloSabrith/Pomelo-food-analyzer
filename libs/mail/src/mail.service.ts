import { MailerService } from '@nestjs-modules/mailer';
import { Injectable } from '@nestjs/common';

@Injectable()
export class MailService {
    constructor(private readonly mailerService: MailerService) {}

    async sendUserConfirmation(email: string, token: string) {
        try {
            const confirmUrl = `https://your-frontend.com/confirm?token=${token}`;
            console.log('sending')
            await this.mailerService.sendMail({
                to: email,
                subject: 'Подтвердите вашу почту',
                template: 'confirmation',
                context: {
                    email,
                    confirmUrl,
                },
            });
            console.log('sended')
        } catch (error) {
            console.log(error)
        }
    }

}
