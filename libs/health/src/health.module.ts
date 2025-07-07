import { HealthController } from "@app/health/health.controller";
import { DynamicModule, Global, Module } from '@nestjs/common';

@Global()
@Module({})
export class HealthModule {
    static register(serviceName: string): DynamicModule {
        return {
            module: HealthModule,
            providers: [
                {
                    provide: 'SERVICE_NAME',
                    useValue: serviceName,
                },
            ],
            controllers: [HealthController],
        };
    }
}
