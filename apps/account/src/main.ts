import { kafkaConsumers } from "@app/kafka";
import { BadRequestException, ValidationPipe } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions } from "@nestjs/microservices";
import { ValidationError } from "class-validator";
import cookieParser from "cookie-parser";
import { AppModule } from './app.module';

async function bootstrap() {
    const app = await NestFactory.create(AppModule);
    const configService = app.get(ConfigService);
    const port = configService.get<number>('ACCOUNT_PORT', 3010);

    app.useGlobalPipes(new ValidationPipe({
        transform       : true,
        exceptionFactory: (errors: ValidationError[] = []) => {
            // By default, class-validator return just array of errors without any keys
            // Return whole errors object to be able to parse it on client side
            return new BadRequestException(errors);
        },
    }));
    app.use(cookieParser());

    // Connect Kafka
    app.connectMicroservice<MicroserviceOptions>(
        kafkaConsumers.account,
        { inheritAppConfig: true } // To enable interceptors for microservice
    );

    await app.startAllMicroservices();
    await app.listen(port);

    console.log("Application is running on: http://localhost:" + port);
}

bootstrap();
