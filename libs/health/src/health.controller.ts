import { HealthService } from "@app/health/health.service";
import { PingContract } from "@app/health/ping.contract";
import { HttpService } from "@nestjs/axios";
import { Controller, Get, HttpException, HttpStatus, Inject } from '@nestjs/common';
import { ClientKafka } from "@nestjs/microservices";

@Controller()
export class HealthController {
    constructor(
        private readonly httpService: HttpService,
        private readonly healthService: HealthService,
        @Inject('SERVICE_NAME') private readonly serviceName: string,
        @Inject('KAFKA_SERVICE') private readonly kafkaService: ClientKafka,
    ) {}
 
    @Get('health')
    async checkHealth() {
        const pingData = await this.healthService.ping();

        if (pingData.details.kafka && pingData.details.kafka.status !== 'up')
            console.log(this.serviceName + ' is not healthy. Kafka connection is down')

        if (pingData.status !== 'up')
            throw new HttpException(this.serviceName + ' service is unhealthy.', HttpStatus.SERVICE_UNAVAILABLE);

        return 'healthy';
    }

    @Get('ping')
    async ping(): Promise<PingContract.Response> {
        return this.healthService.ping();
    }
}
