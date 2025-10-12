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
        return 'Hi! It is product-analyzer microservice.';
    }

    @MessagePattern(PingContract.getTopic('product-analyzer'))
    async handlePing(data: PingContract.Request) {
        return {
            status     : 'up',
            service    : data.serviceName,
            requestTime: Date.now() - data.startTime + 'ms'
        };
    }
}
