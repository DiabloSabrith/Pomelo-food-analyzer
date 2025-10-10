import { BILLING_PROXY } from "@api-gateway/billing/billing.proxy";
import { proxyMiddlewareFactory } from "@api-gateway/common/proxy/proxy-middleware.factory";
import { microserviceUrls } from "@app/config";
import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';

@Module({})
export class BillingModule implements NestModule {
    configure(consumer: MiddlewareConsumer) {
        consumer
            .apply(proxyMiddlewareFactory(microserviceUrls.billing))
            .forRoutes(...BILLING_PROXY);
    }
}
