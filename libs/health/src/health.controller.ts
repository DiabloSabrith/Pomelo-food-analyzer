import { HttpService } from "@nestjs/axios";
import { Controller, Get, Inject } from '@nestjs/common';
import { firstValueFrom } from "rxjs";

@Controller()
export class HealthController {
    constructor(
        private readonly httpService: HttpService,
        @Inject('SERVICE_NAME') private readonly serviceName: string,
    ) {}

    @Get('health')
    async checkHealth(): Promise<any> {
        const response = await firstValueFrom(
            this.httpService.get<Record<string, {
                status: 'up' | 'down';
            }>>('http://api-gateway:3000/ping')
        );

        // if (response.data[this.serviceName].status !== 'up') {
        //     console.log(this.serviceName + ' is not healthy. Kafka connection is down')
        //     throw new Error('Service is not healthy, kafka connection is down');
        // }

        return response.data;
    }
}
