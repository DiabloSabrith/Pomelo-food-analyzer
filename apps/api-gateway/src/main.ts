import { bootstrapMicroservice } from "@app/bootstrap";
import { kafkaConsumers } from "@app/kafka";
import { AppModule } from "./app.module";

bootstrapMicroservice({
    appModule  : AppModule,
    serviceName: 'Api-gateway',
    portEnvKey : 'API_GATEWAY_PORT',
    defaultPort: 3000,
    kafkaConfig: kafkaConsumers.apiGatewayService
});