import { bootstrapMicroservice } from "@app/bootstrap";
import { kafkaConsumers } from "@app/kafka";
import { AppModule } from "./app.module";

bootstrapMicroservice({
    appModule  : AppModule,
    serviceName: 'Billing',
    portEnvKey : 'BILLING_PORT',
    defaultPort: 3050,
    kafkaConfig: kafkaConsumers.billing
});