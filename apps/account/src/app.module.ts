import { DatabaseModule } from "@account/database/database.module";
import { ConfigModule } from "@app/config/config.module";
import { HealthModule } from "@app/health";
import { KafkaModule } from "@app/kafka";
import { MailModule } from "@app/mail";
import { MetricsModule } from "@app/metrics";
import { HttpModule } from "@nestjs/axios";
import { Module } from '@nestjs/common';
import { ScheduleModule } from "@nestjs/schedule";
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';

@Module({
    imports: [
        KafkaModule.register('account'),
        HealthModule.register('account'),
        MailModule.forRoot(),
        ScheduleModule.forRoot(),
        HttpModule.register({
            global: true
        }),
        DatabaseModule,
        MetricsModule,
        ConfigModule,
        
        UserModule,
        AuthModule,
    ],
    controllers: [AppController],
    providers: [AppService],
})
export class AppModule {}
