import { HealthModule } from "@app/health";
import { KafkaModule } from "@app/kafka";
import { MetricsModule } from "@app/metrics";
import { HttpModule } from "@nestjs/axios";
import { Module } from '@nestjs/common';
import { DatabaseModule } from "@scan/database/database.module";
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ScanModule } from './scan/scan.module';

@Module({
    imports: [
        KafkaModule.register('scan'),
        HealthModule.register('scan'),
        HttpModule.register({ global: true }),
        DatabaseModule,
        MetricsModule,
        ScanModule,
    ],
    controllers: [AppController],
    providers: [AppService],
})
export class AppModule {}
