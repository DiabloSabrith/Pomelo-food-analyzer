import { DatabaseModule } from "@account/database/database.module";
import { ConfigModule } from "@app/config/config.module";
import { MetricsModule } from "@app/metrics";
import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';

@Module({
    imports: [
        DatabaseModule,
        MetricsModule,
        ConfigModule,
    ],
    controllers: [AppController],
    providers: [AppService],
})
export class AppModule {}
