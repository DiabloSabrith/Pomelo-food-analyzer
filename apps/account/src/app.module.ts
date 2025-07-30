import { DatabaseModule } from "@account/database/database.module";
import { ConfigModule } from "@app/config/config.module";
import { MetricsModule } from "@app/metrics";
import { Module } from '@nestjs/common';
import { ScheduleModule } from "@nestjs/schedule";
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';

@Module({
    imports: [
        ScheduleModule.forRoot(),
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
