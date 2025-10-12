import { bootstrapMicroservice } from "@app/bootstrap";
import { kafkaConsumers } from "@app/kafka/kafka-consumers";
import { AppModule } from './app.module';

bootstrapMicroservice({
    appModule      : AppModule,
    serviceName    : 'Product-analyzer',
    portEnvKey     : 'PRODUCT_ANALYZER_PORT',
    defaultPort    : 3030,
    kafkaConfig    : kafkaConsumers.productAnalyzerService,
    useCors        : false,
    useCookieParser: false
});