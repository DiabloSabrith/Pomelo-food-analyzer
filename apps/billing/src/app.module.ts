import { KafkaModule } from "@app/kafka";
import { DatabaseModule } from "@billing/database/database.module";
import { ConfigModule } from "@app/config/config.module";
import { HealthModule } from "@app/health";
import { MailModule } from "@app/mail";
import { MetricsModule } from "@app/metrics";
import { HttpModule } from "@nestjs/axios";
import { Module } from '@nestjs/common';
import { ScheduleModule } from "@nestjs/schedule";
import { AppController } from './app.controller';
import { SubscriptionModule } from './subscription/subscription.module';

@Module({
    imports: [
        KafkaModule.register('billing'),
        HealthModule.register('billing'),
        MailModule.forRoot(),
        ScheduleModule.forRoot(),
        HttpModule.register({
            global: true
        }),
        DatabaseModule,
        MetricsModule,
        ConfigModule,
        SubscriptionModule,

    ],
    controllers: [AppController],
})
export class AppModule {}
