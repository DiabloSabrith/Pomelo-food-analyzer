import { kafkaConsumers } from "@app/kafka";
import { AxiosHttpExceptionFilter } from "@app/response-formatters";
import { ValidationPipe } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { NestFactory } from "@nestjs/core";
import { MicroserviceOptions } from "@nestjs/microservices";
import cookieParser from "cookie-parser";
import { AppModule } from "./app.module";

async function bootstrap() {
    const app = await NestFactory.create(AppModule, {bodyParser: true});

    const configService = app.get(ConfigService);
    const port = configService.get<number>('API_GATEWAY_PORT', 3000);
    const webUrl = configService.get<string>('WEB_URL', 'http://localhost:8000');

    app.useGlobalPipes(new ValidationPipe({ transform: true }));
    app.useGlobalFilters(new AxiosHttpExceptionFilter());
    app.use(cookieParser());
    app.enableCors({
        origin: ['http://localhost:8000', 'https://pomelo.colorbit.ru', webUrl],
        credentials: true,
    });

    // Connect Kafka
    app.connectMicroservice<MicroserviceOptions>(
        kafkaConsumers.apiGatewayService,
        { inheritAppConfig: true } // To enable interceptors for microservice
    );
    // app.enableShutdownHooks(); // For correct disconnect from kafka (significantly slow down reconnect)

    await app.startAllMicroservices();
    await app.listen(port);

    console.log("Application is running on: http://localhost:" + port);
}

bootstrap();
