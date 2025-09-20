import { Module } from '@nestjs/common';
import { ConfigModule as NestConfigModule } from '@nestjs/config';
import * as Joi from 'joi';

@Module({
    imports: [
        NestConfigModule.forRoot({
            isGlobal         : true,
            validationSchema : Joi.object({
                // Postgresql settings
                DB_USER                 : Joi.string().required(),
                DB_PASSWORD             : Joi.string().required(),
                DB_PORT                 : Joi.number().port().required(),
                DB_HOST                 : Joi.string().required(),
                SCAN_DB_NAME            : Joi.string().required(),
                PRODUCT_ANALYZER_DB_NAME: Joi.string().required(),
                ACCOUNT_DB_NAME         : Joi.string().required(),

                // S3 settings
                S3_ENDPOINT   : Joi.string().uri().required(),
                S3_REGION     : Joi.string().required(),
                S3_ACCESS_KEY : Joi.string().required(),
                S3_SECRET_KEY : Joi.string().required(),
                S3_BUCKET_NAME: Joi.string().required(),

                // Ports and URLs of all microservices
                WEB_URL                     : Joi.string().uri().required(),
                API_URL                     : Joi.string().uri().required(),
                NEXT_PUBLIC_API_URL         : Joi.string().uri().required(),
                WEB_HOST                    : Joi.string().uri().required(),
                WEB_PORT                    : Joi.number().port().required(),
                API_GATEWAY_HOST            : Joi.string().uri().required(),
                API_GATEWAY_PORT            : Joi.number().port().required(),
                ACCOUNT_HOST                : Joi.string().uri().required(),
                ACCOUNT_PORT                : Joi.number().port().required(),
                SCAN_HOST                   : Joi.string().uri().required(),
                SCAN_PORT                   : Joi.number().port().required(),
                PRODUCT_ANALYZER_HOST       : Joi.string().uri().required(),
                PRODUCT_ANALYZER_PORT       : Joi.number().port().required(),
                INGREDIENTS_RECOGNITION_HOST: Joi.string().uri().required(),
                INGREDIENTS_RECOGNITION_PORT: Joi.number().port().required(),

                // Kafka
                KAFKA_BROKER: Joi.string().required(),

                // Redis
                REDIS_URL: Joi.string().uri().required(),

                // OCR
                OPENAI_API_KEY: Joi.string().required(),

                // Auth
                ACCESS_TOKEN_SECRET     : Joi.string().required(),
                ACCESS_TOKEN_EXPIRATION : Joi.string().required(),
                REFRESH_TOKEN_SECRET    : Joi.string().required(),
                REFRESH_TOKEN_EXPIRATION: Joi.string().required(),
                EMAIL_CONFIRM_TOKEN_SECRET: Joi.string().required(),
                EMAIL_CONFIRM_URL: Joi.string().uri().required(),
                PASSWORD_RESET_TOKEN_SECRET: Joi.string().required(),
                PASSWORD_RESET_URL: Joi.string().uri().required(),

                GOOGLE_CLIENT_ID    : Joi.string().required(),
                GOOGLE_CLIENT_SECRET: Joi.string().required(),
                GOOGLE_CALLBACK_URL : Joi.string().uri().required(),

                // Mail
                MAIL_HOST: Joi.string().required(),
                MAIL_PORT: Joi.number().required(),
                MAIL_USER: Joi.string().required(),
                MAIL_PASSWORD: Joi.string().required(),

                // Yandex metrica
                NEXT_PUBLIC_YANDEX_METRIKA_ID: Joi.string().required(),
            }),
            validationOptions: {
                abortEarly: false, // Show all validation errors
            },
        })
    ],
    exports: [NestConfigModule],
})

export class ConfigModule {
}
