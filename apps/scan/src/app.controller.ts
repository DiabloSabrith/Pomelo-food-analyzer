import { PingContract } from "@app/kafka";
import { Controller, Get, Inject } from '@nestjs/common';
import { ClientKafka, MessagePattern } from "@nestjs/microservices";

@Controller()
export class AppController {
    constructor(
        @Inject('KAFKA_SERVICE') private readonly kafkaService: ClientKafka,
    ) {
    }

    @Get()
    getHello(): string {
        return 'Hi! It is scan microservice.';
    }

    @MessagePattern(PingContract.getTopic('scan'))
    async handlePing(data: PingContract.Request) {
        return {
            status     : 'up',
            service    : data.serviceName,
            requestTime: Date.now() - data.startTime + 'ms'
        };
    }
}
