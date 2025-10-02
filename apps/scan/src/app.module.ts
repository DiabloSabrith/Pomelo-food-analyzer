import { HealthModule } from "@app/health";
import { KafkaModule } from "@app/kafka";
import { MetricsModule } from "@app/metrics";
import { HttpModule } from "@nestjs/axios";
import { Module } from '@nestjs/common';
import { ScheduleModule } from "@nestjs/schedule";
import { DatabaseModule } from "@scan/database/database.module";
import { QuotaModule } from "@scan/quota/quota.module";
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ScanModule } from './scan/scan.module';

@Module({
    imports: [
        KafkaModule.register('scan'),
        HealthModule.register('scan'),
        HttpModule.register({ global: true }),
        ScheduleModule.forRoot(),
        MetricsModule,

        DatabaseModule,
        ScanModule,
        QuotaModule,
    ],
    controllers: [AppController],
    providers: [AppService],
})
export class AppModule {}
