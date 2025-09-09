import { kafkaConsumers } from "@app/kafka/kafka-consumers";
import { ValidationPipe } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions } from "@nestjs/microservices";
import cookieParser from "cookie-parser";
import { AppModule } from './app.module';

async function bootstrap() {
    const app = await NestFactory.create(AppModule);
    const configService = app.get(ConfigService);
    const port = configService.get<number>('SCAN_PORT', 3002);

    app.use(cookieParser());
    app.useGlobalPipes(new ValidationPipe({
        transform: true,
        transformOptions: { enableImplicitConversion: true }
    }));

    // Connect Kafka
    // app.enableShutdownHooks(); // For correct disconnect from kafka
    app.connectMicroservice<MicroserviceOptions>(
        kafkaConsumers.scanService,
        { inheritAppConfig: true } // To enable interceptors for microservice
    );

    await app.listen(port);
    await app.startAllMicroservices();

    console.log("Application is running on: http://localhost:" + port);
}
bootstrap();
