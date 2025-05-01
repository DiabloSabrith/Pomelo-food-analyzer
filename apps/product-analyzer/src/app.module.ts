import {CacheModule} from "@app/cache";
import {ConfigModule} from "@app/config";
import {KafkaModule} from "@app/kafka";
import {MetricsModule} from "@app/metrics";
import {Module} from '@nestjs/common';
import {DatabaseModule} from "@product-analyzer/database/database.module";
import {AnalysisModule} from './analysis/analysis.module';
import {AppController} from './app.controller';
import {AppService} from './app.service';
import {EventEmitterModule} from "@nestjs/event-emitter";
import {IngredientModule} from "@product-analyzer/ingredient/ingredient.module";

@Module({
    imports: [
        KafkaModule.register('product-analyzer'),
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
