import { HttpService } from "@nestjs/axios";
import { Controller, Get, Inject, Optional } from '@nestjs/common';
import { ClientKafka } from "@nestjs/microservices";
import { firstValueFrom } from "rxjs";

@Controller()
export class HealthController {
    constructor(
        private readonly httpService: HttpService,
        @Inject('SERVICE_NAME') private readonly serviceName: string,
        @Optional() @Inject('KAFKA_SERVICE') private readonly kafkaService?: ClientKafka,
    ) {}
 
    @Get('health')
    async checkHealth() {
        // const response = await firstValueFrom(
        //     this.httpService.get<Record<string, {
        //         status: 'up' | 'down';
        //     }>>('http://api-gateway:3000/ping')
        // );

        const isKafkaHealthy = this.kafkaService ? await firstValueFrom(this.kafkaService.status) : false;

        if (
            !isKafkaHealthy
        ) {
            console.log(this.serviceName + ' is not healthy. Kafka connection is down')
            throw new Error(this.serviceName + ' is not healthy. Kafka connection is down');
        }

        return 'healthy';
    }
}
