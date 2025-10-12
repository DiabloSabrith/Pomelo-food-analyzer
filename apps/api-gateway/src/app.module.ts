import { BillingModule } from "@api-gateway/billing/billing.module";
import { ConfigModule } from "@app/config/config.module";
import { HealthModule } from "@app/health";
import { KafkaModule } from "@app/kafka";
import { MetricsModule } from "@app/metrics";
import { HttpModule } from "@nestjs/axios";
import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { ScanModule } from './scan/scan.module';
import { StorageModule } from './storage/storage.module';
import { AccountModule } from './account/account.module';

@Module({
    imports    : [
        KafkaModule.register('api-gateway'),
        HealthModule.register('api-gateway'),
        ConfigModule,
        MetricsModule,
        HttpModule.register({
            global: true
        }),
        ScanModule,
        StorageModule,
        AccountModule,
        BillingModule,
    ],
    controllers: [AppController],
})
export class AppModule {

}
