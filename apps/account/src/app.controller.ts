import { PingContract } from "@app/kafka";
import { MailService } from "@app/mail";
import { Controller, Get } from '@nestjs/common';
import { MessagePattern } from "@nestjs/microservices";

@Controller()
export class AppController {
    constructor(
        private readonly mailService: MailService,
    ) {
    }

    @Get()
    getHello(): string {
        return `Hi! It's Account microservice`;
    }

    @MessagePattern(PingContract.getTopic('account'))
    async handlePing(data: PingContract.Request) {
        return {
            status     : 'up',
            service    : data.serviceName,
            requestTime: Date.now() - data.startTime + 'ms'
        };
    }
}
