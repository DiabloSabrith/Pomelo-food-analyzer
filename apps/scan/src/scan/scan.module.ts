import { UserMiddleware } from "@app/auth";
import { S3Module } from "@app/s3";
import { MiddlewareConsumer, Module, RequestMethod } from '@nestjs/common';
import { ScanEventsController, ScanController } from "@scan/scan/controllers";
import { QuotaRepository, ScanRepository } from "@scan/scan/repositories";
import { QuotaService, ScanService } from "@scan/scan/services";

@Module({
    imports    : [S3Module],
    controllers: [ScanController, ScanEventsController],
    providers  : [ScanService, ScanRepository, QuotaRepository, QuotaService],
    exports    : [ScanService],
})
export class ScanModule {
    configure(consumer: MiddlewareConsumer) {
        consumer
            .apply(UserMiddleware)
            .forRoutes(
                { path: 'scans/my', method: RequestMethod.GET },
                { path: 'scans', method: RequestMethod.POST },
                { path: 'scans/quota', method: RequestMethod.GET },
            );
    }
}
