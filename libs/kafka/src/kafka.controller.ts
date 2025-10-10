import { PingContract } from "@app/kafka/ping.contract";
import { Controller, Get, Inject, OnModuleInit } from '@nestjs/common';
import { ClientKafka } from "@nestjs/microservices";
import { catchError, firstValueFrom, timeout } from "rxjs";

@Controller()
export class KafkaController implements OnModuleInit {
    private readonly services = [
        'api-gateway',
        'account',
        'scan',
        'product-analyzer',
        'ingredients-recognition',
        'billing'
    ];

    constructor(
        @Inject('KAFKA_SERVICE') private readonly kafkaService: ClientKafka,
    ) {}

    async onModuleInit() {
        // Subscribe to response for .send method
        this.services.forEach((service) => {
            this.kafkaService.subscribeToResponseOf(service + '.ping.request');
        });
        this.kafkaService.connect();
    }

    @Get('ping-kafka')
    async pingMicroservices(): Promise<Record<string, PingContract.Response>> {
        const responses: Record<string, PingContract.Response> = {};

        const pingPromises = this.services.map(async (service) => {
            responses[service] = <PingContract.Response>await firstValueFrom(
                this.kafkaService
                    .send<PingContract.Response, PingContract.Request>(
                        `${service}.ping.request`,
                        {
                            serviceName: service,
                            startTime  : Date.now()
                        }
                    )
                    .pipe(
                        timeout(1000),
                        catchError(() => [{
                            status     : 'down',
                            service,
                            requestTime: '1s',
                            message    : 'timeout',
                        }])
                    )
            );
        });

        await Promise.all(pingPromises);

        return responses;
    }

    // Example of usage in microservices
    // @MessagePattern('api-gateway' + PingContract.topic)
    // async handlePing(data: PingContract.Request) {
    //     return {
    //         status: 'ok',
    //         service: data.serviceName,
    //         requestTime: Date.now() - data.startTime + 'ms'
    //     };
    // }
}
