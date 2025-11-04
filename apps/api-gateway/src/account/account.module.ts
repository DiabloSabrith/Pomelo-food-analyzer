import { ACCOUNT_PROXY } from "@api-gateway/account/account.proxy";
import { proxyMiddlewareFactory } from "@api-gateway/common/proxy/proxy-middleware.factory";
import { microserviceUrls } from "@app/config";
import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { AccountController } from './account.controller';

@Module({
  controllers: [AccountController],
})
export class AccountModule implements NestModule {
    configure(consumer: MiddlewareConsumer) {
        consumer
            .apply(proxyMiddlewareFactory(microserviceUrls.account))
            .forRoutes(...ACCOUNT_PROXY);
    }
}
