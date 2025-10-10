import { bootstrapMicroservice } from "@app/bootstrap";
import { kafkaConsumers } from "@app/kafka";
import { AppModule } from './app.module';

bootstrapMicroservice({
    appModule  : AppModule,
    serviceName: 'Account',
    portEnvKey : 'ACCOUNT_PORT',
    defaultPort: 3010,
    kafkaConfig: kafkaConsumers.account
});