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
        return this.appService.getHello();
    }
}
