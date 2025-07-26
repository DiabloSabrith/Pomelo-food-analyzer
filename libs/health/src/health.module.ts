import { HealthController } from "@app/health/health.controller";
import { HealthService } from "@app/health/health.service";
import { HttpModule } from "@nestjs/axios";
import { DynamicModule, Global, Module } from '@nestjs/common';

@Global()
@Module({})
export class HealthModule {
    static register(serviceName: string): DynamicModule {
        return {
            module: HealthModule,
            providers: [
                {
                    // Provide serviceName to controller or service
                    provide: 'SERVICE_NAME',
                    useValue: serviceName,
                },
                HealthService,
            ],
            controllers: [HealthController],
            imports: [HttpModule],
        };
    }
}
