import { proxyMiddlewareFactory } from "@api-gateway/common/proxy/proxy-middleware.factory";
import { SCAN_PROXY } from "@api-gateway/scan/scan.proxy";
import { ScanService } from "@api-gateway/scan/scan.service";
import { microserviceUrls } from "@app/config";
import { MiddlewareConsumer, Module, RequestMethod } from '@nestjs/common';
import { ScanController } from './scan.controller';

@Module({
  controllers: [ScanController],
  providers: [ScanService],
  exports: [ScanService]
})
export class ScanModule {
    configure(consumer: MiddlewareConsumer) {
        consumer
            .apply(proxyMiddlewareFactory(microserviceUrls.scan))
            .forRoutes(...SCAN_PROXY);
    }

    // configure(consumer: MiddlewareConsumer) {
    //     consumer
    //         .apply(...SCAN_PROXY.map(route => proxyMiddlewareFactory(route.target)))
    //         .forRoutes(...SCAN_PROXY.map(route => ({
    //             path: route.path,
    //             method: RequestMethod.ALL
    //         })));
    // }
}
