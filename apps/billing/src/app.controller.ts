import { PingContract } from "@app/kafka";
import { Controller, Get } from '@nestjs/common';
import { MessagePattern } from "@nestjs/microservices";

@Controller()
export class AppController {
    constructor() {
    }

    @Get()
    getHello(): string {
        return 'Hi! It is Billing microservice';
    }

    @MessagePattern(PingContract.getTopic('billing'))
    async handlePing(data: PingContract.Request) {
        return {
            status     : 'up',
            service    : data.serviceName,
            requestTime: Date.now() - data.startTime + 'ms'
        };
    }
}
