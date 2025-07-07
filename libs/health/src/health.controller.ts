import { HttpService } from "@nestjs/axios";
import { Controller, Get, Inject } from '@nestjs/common';

@Controller()
export class HealthController {
    private readonly services = [
        'api-gateway',
        'scan',
        'product-analyzer',
        'ingredients-recognition'
    ];

    constructor(
        private readonly httpService: HttpService,
        @Inject('SERVICE_NAME') private readonly serviceName: string,
    ) {}

    @Get('health')
    async checkHealth(): Promise<any> {
        return this.serviceName;
    }
}
