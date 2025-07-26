import { PingContract } from "@app/health/ping.contract";
import { PingContract as KafkaPingContract } from "@app/kafka";
import { HttpService } from "@nestjs/axios";
import { Inject, Injectable } from '@nestjs/common';
import { ClientKafka } from "@nestjs/microservices";
import { firstValueFrom } from "rxjs";

@Injectable()
export class HealthService {

    constructor(
        private readonly httpService: HttpService,
        @Inject('SERVICE_NAME') private readonly serviceName: string,
        @Inject('KAFKA_SERVICE') private readonly kafkaService: ClientKafka,
    ) {}

    async ping(): Promise<PingContract.Response> {
        const kafkaResponse = (await firstValueFrom(
            this.httpService.get<Record<string, KafkaPingContract.Response>>(
                'http://api-gateway:3000/ping-kafka'
            )
        )).data[this.serviceName];

        const kafkaStatus = await firstValueFrom(this.kafkaService.status);
        const isKafkaConnectionHealthy = (kafkaResponse ?? {status: 'up'}).status === 'up'

        return {
            service: this.serviceName,
            status: (isKafkaConnectionHealthy) ? 'up' : 'down',
            details : {
                kafka: kafkaResponse && {
                    ...kafkaResponse,
                    kafkaStatus: kafkaStatus,
                }
            },
            version: '1.0.0',
            responseTime: '',
            timestamp: new Date().toISOString(),
        };
    }
}
