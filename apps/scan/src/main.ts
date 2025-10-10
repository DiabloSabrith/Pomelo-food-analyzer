import { bootstrapMicroservice } from "@app/bootstrap";
import { kafkaConsumers } from "@app/kafka/kafka-consumers";
import { AppModule } from './app.module';

bootstrapMicroservice({
    appModule  : AppModule,
    serviceName: 'Scan',
    portEnvKey : 'SCAN_PORT',
    defaultPort: 3020,
    kafkaConfig: kafkaConsumers.scanService
});