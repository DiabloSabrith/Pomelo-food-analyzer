import { UserMiddleware } from "@app/auth";
import { S3Module } from "@app/s3";
import { MiddlewareConsumer, Module, RequestMethod } from '@nestjs/common';
import { ScanEventsController, ScanHttpController } from "@scan/scan/controllers";
import { ScanRepository } from "@scan/scan/repositories";
import { GuestScanCounterService, ScanQuotaService, ScanService } from "@scan/scan/services";

@Module({
    imports    : [S3Module],
    controllers: [ScanHttpController, ScanEventsController],
    providers  : [ScanService, ScanRepository, GuestScanCounterService, ScanQuotaService],
    exports    : [ScanService],
})
export class ScanModule {
    configure(consumer: MiddlewareConsumer) {
        consumer
            .apply(UserMiddleware)
            .forRoutes(
                { path: 'scans/my', method: RequestMethod.GET },
                { path: 'scans', method: RequestMethod.POST }
            );
    }
}
