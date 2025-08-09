import { getMailConfig } from "@app/mail/mail.config";
import { MailerModule, MailerOptions } from '@nestjs-modules/mailer';
import { HandlebarsAdapter } from "@nestjs-modules/mailer/dist/adapters/handlebars.adapter";
import { DynamicModule, Global, Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { join } from 'path';
import { MailService } from './mail.service';

export type MailModuleOptions = {
    mailTemplatesDir?: string;
};

@Global()
@Module({})
export class MailModule {
    static forRoot(options?: MailModuleOptions): DynamicModule {
        return {
            module: MailModule,
            imports: [
                MailerModule.forRootAsync({
                    imports: [ConfigModule],
                    useFactory: async (configService: ConfigService): Promise<MailerOptions> => {
                        const config = getMailConfig(configService);
                        console.log(config)
                        return {
                            transport: {
                                host: config.host,
                                port: config.port,
                                auth: {
                                    user: config.user,
                                    pass: config.password,
                                },
                                // debug: true,
                                logger: true
                            },
                            defaults: {
                                from: config.from,
                            },
                            template: {
                                dir: join(process.cwd(), options?.mailTemplatesDir ?? 'mail-templates'),
                                adapter: new HandlebarsAdapter(),
                                options: { strict: true },
                            },
                        };
                    },
                    inject: [ConfigService],
                }),
                ConfigModule,
            ],
            providers: [MailService],
            exports: [MailService],
        };
    }

    static forFeature(options?: MailModuleOptions): DynamicModule {
        return this.forRoot(options);
    }
}