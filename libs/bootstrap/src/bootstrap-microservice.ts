import { BadRequestException, INestApplication, ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions } from '@nestjs/microservices';
import { ValidationError } from 'class-validator';
import cookieParser from 'cookie-parser';

export interface BootstrapOptions {
    appModule: any;
    serviceName: string;
    portEnvKey?: string;
    defaultPort?: number;

    kafkaConfig?: MicroserviceOptions;

    setupApp?: (app: INestApplication) => Promise<void> | void;

    useCookieParser?: boolean;
    useCors?: boolean;
    useValidationPipe?: boolean;
}

export async function bootstrapMicroservice(options: BootstrapOptions) {
    const {
              appModule,
              serviceName       = 'App',
              portEnvKey        = 'PORT',
              defaultPort       = 3000,
              kafkaConfig,
              setupApp,

              useValidationPipe = true,
              useCookieParser   = true,
              useCors           = true,
          } = options;

    const app = await NestFactory.create(appModule);

    const configService = app.get(ConfigService);
    const port = configService.get<number>(portEnvKey, defaultPort);
    const webUrl = configService.get<string>('WEB_URL', 'http://localhost:8000');

    // ===== CORS =====
    if (options.useCors)
        app.enableCors({
            origin     : ['http://localhost:8000', 'https://pomelo.colorbit.ru', webUrl],
            credentials: true,
        });

    // ===== Class-validator =====
    if (options.useValidationPipe)
        app.useGlobalPipes(new ValidationPipe({
            transform       : true, // Automatically transform payloads to DTO classes
            transformOptions: { enableImplicitConversion: true }, // Transform types without @Type decorator
            exceptionFactory: (errors: ValidationError[] = []) => {
                // By default, class-validator return just array of errors without any keys
                // Return whole errors object to be able to parse it on the client side
                return new BadRequestException(errors);
            },
        }));

    // ===== Cookie parser ======
    if (options.useCookieParser)
        app.use(cookieParser());

    // ===== Custom setup (user-defined) =====
    if (setupApp) {
        await setupApp(app);
    }

    // ===== Kafka =====
    if (kafkaConfig) {
        app.connectMicroservice<MicroserviceOptions>(kafkaConfig, {
            inheritAppConfig: true, // To enable interceptors for microservice
        });
        // app.enableShutdownHooks(); // For correct disconnect from kafka (significantly slow down reconnect)

        await app.startAllMicroservices();
    }

    await app.listen(port);
    console.log(`[${serviceName}] Application is running on: http://localhost:${port}`);
}
