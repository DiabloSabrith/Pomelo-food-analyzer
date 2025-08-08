import { MailService } from "@app/mail";
import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
    constructor(
        private readonly appService: AppService,
        private readonly mailService: MailService,
    ) {
    }

    @Get()
    getHello(): string {
        this.mailService.sendUserConfirmation(
            'katik7979@gmail.com',
            'token-poken'
        )
        return this.appService.getHello();
    }
}
