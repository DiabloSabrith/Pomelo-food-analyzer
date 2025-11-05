import { Module } from '@nestjs/common';
import { ConfigModule as NestConfigModule } from '@nestjs/config';
import { z } from 'zod';

const ConfigSchema = z.object({
    NODE_ENV: z.enum(['development', 'production']).default('production'),

    // Postgresql settings
    DB_USER                 : z.string(),
    DB_PASSWORD             : z.string(),
    DB_PORT                 : z.coerce.number().int().min(1).max(65535),
    DB_HOST                 : z.string(),
    SCAN_DB_NAME            : z.string(),
    PRODUCT_ANALYZER_DB_NAME: z.string(),
    ACCOUNT_DB_NAME         : z.string(),
    BILLING_DB_NAME         : z.string(),

    // S3 settings
    S3_ENDPOINT   : z.url(),
    S3_REGION     : z.string(),
    S3_ACCESS_KEY : z.string(),
    S3_SECRET_KEY : z.string(),
    S3_BUCKET_NAME: z.string(),

    // Ports and URLs of all microservices
    WEB_URL                     : z.url(),
    API_URL                     : z.url(),
    NEXT_PUBLIC_WEB_URL         : z.url(),
    NEXT_PUBLIC_API_URL         : z.url(),
    WEB_HOST                    : z.url(),
    WEB_PORT                    : z.coerce.number().int().min(1).max(65535),
    API_GATEWAY_HOST            : z.url(),
    API_GATEWAY_PORT            : z.coerce.number().int().min(1).max(65535),
    ACCOUNT_HOST                : z.url(),
    ACCOUNT_PORT                : z.coerce.number().int().min(1).max(65535),
    SCAN_HOST                   : z.url(),
    SCAN_PORT                   : z.coerce.number().int().min(1).max(65535),
    PRODUCT_ANALYZER_HOST       : z.url(),
    PRODUCT_ANALYZER_PORT       : z.coerce.number().int().min(1).max(65535),
    INGREDIENTS_RECOGNITION_HOST: z.url(),
    INGREDIENTS_RECOGNITION_PORT: z.coerce.number().int().min(1).max(65535),
    BILLING_HOST                : z.url(),
    BILLING_PORT                : z.coerce.number().int().min(1).max(65535),

    // Kafka
    KAFKA_BROKER: z.string(),

    // Redis
    REDIS_URL: z.string().url(),

    // OCR
    OPENAI_API_KEY: z.string(),

    // Auth
    ACCESS_TOKEN_SECRET        : z.string(),
    ACCESS_TOKEN_EXPIRATION    : z.string(),
    REFRESH_TOKEN_SECRET       : z.string(),
    REFRESH_TOKEN_EXPIRATION   : z.string(),
    EMAIL_CONFIRM_TOKEN_SECRET : z.string(),
    EMAIL_CONFIRM_URL          : z.url(),
    PASSWORD_RESET_TOKEN_SECRET: z.string(),
    PASSWORD_RESET_URL         : z.url(),

    GOOGLE_CLIENT_ID    : z.string(),
    GOOGLE_CLIENT_SECRET: z.string(),
    GOOGLE_CALLBACK_URL : z.url(),

    // Mail
    MAIL_HOST    : z.string(),
    MAIL_PORT    : z.coerce.number().int().min(1),
    MAIL_USER    : z.string(),
    MAIL_PASSWORD: z.string(),

    // Yandex metrika
    NEXT_PUBLIC_YANDEX_METRIKA_ID: z.string(),
});

@Module({
    imports: [
        NestConfigModule.forRoot({
            isGlobal         : true,
            validationSchema : {
                validate: (config: Record<string, any>) => {
                    try {
                        return ConfigSchema.parse(config);
                    } catch (error) {
                        throw new Error(`Configuration validation error: ${error.message}`);
                    }
                },
            },
            validationOptions: {
                abortEarly: false, // Show all validation errors
            },
        }),
    ],
    exports: [NestConfigModule],
})
export class ConfigModule {
}