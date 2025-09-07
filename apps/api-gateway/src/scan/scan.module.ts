import { proxyMiddlewareFactory } from "@api-gateway/common/proxy/proxy-middleware.factory";
import { SCAN_PROXY } from "@api-gateway/scan/scan.proxy";
import { ScanService } from "@api-gateway/scan/scan.service";
import { MiddlewareConsumer, Module, RequestMethod } from '@nestjs/common';
import { ScanController } from './scan.controller';

@Module({
  controllers: [ScanController],
  providers: [ScanService],
  exports: [ScanService]
})
export class ScanModule {
    configure(consumer: MiddlewareConsumer) {
        for (const route of SCAN_PROXY) {
            consumer
                .apply(proxyMiddlewareFactory(route.target))
                .forRoutes({
                    path: route.path,
                    method: RequestMethod.ALL
                });
        }
    }
}
