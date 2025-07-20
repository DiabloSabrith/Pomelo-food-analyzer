import { DatabaseModule } from "@account/database/database.module";
import { ConfigModule } from "@app/config/config.module";
import { MetricsModule } from "@app/metrics";
import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { AuthModule } from './auth/auth.module';

@Module({
    imports: [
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
