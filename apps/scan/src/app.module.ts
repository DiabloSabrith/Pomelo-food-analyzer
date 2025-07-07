import { ConfigModule } from "@app/config/config.module";
import { HealthModule } from "@app/health";
import { KafkaModule } from "@app/kafka";
import { MetricsModule } from "@app/metrics";
import { Module } from '@nestjs/common';
import { DatabaseModule } from "@scan/database/database.module";
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ScanModule } from './scan/scan.module';
import { UserModule } from './user/user.module';

@Module({
    imports: [
        KafkaModule.register('scan'),
        HealthModule.register('scan'),
        ConfigModule,
        DatabaseModule,
        MetricsModule,
        ScanModule,
        UserModule,
    ],
    controllers: [AppController],
    providers: [AppService],
})
export class AppModule {}
