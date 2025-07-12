import { CacheModule } from "@app/cache";
import { ConfigModule } from "@app/config/config.module";
import { HealthModule } from "@app/health";
import { KafkaModule } from "@app/kafka";
import { MetricsModule } from "@app/metrics";
import { Module } from '@nestjs/common';
import { EventEmitterModule } from "@nestjs/event-emitter";
import { DatabaseModule } from "@product-analyzer/database/database.module";
import { IngredientModule } from "@product-analyzer/ingredient/ingredient.module";
import { AnalysisModule } from './analysis/analysis.module';
import { AppController } from './app.controller';
import { AppService } from './app.service';

@Module({
    imports: [
        KafkaModule.register('product-analyzer'),
        HealthModule.register('product-analyzer'),
        EventEmitterModule.forRoot(),
        ConfigModule,
        DatabaseModule,
        CacheModule,
        MetricsModule,

        AnalysisModule,
        IngredientModule,
    ],
    controllers: [AppController],
    providers: [AppService],
})
export class AppModule {}
