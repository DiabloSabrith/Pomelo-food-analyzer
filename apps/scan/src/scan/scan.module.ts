import { UserMiddleware } from "@app/auth";
import { S3Module } from "@app/s3";
import { MiddlewareConsumer, Module, RequestMethod } from '@nestjs/common';
import { ScanRepository } from "@scan/scan/scan.repository";
import { GuestScanCounterService } from './guest-scan-counter.service';
import { ScanController } from './scan.controller';
import { ScanService } from './scan.service';

@Module({
    imports: [
        S3Module,

    ],
    controllers: [ScanController],
    providers: [ScanService, ScanRepository, GuestScanCounterService],
    exports: [ScanService],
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
