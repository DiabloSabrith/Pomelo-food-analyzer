import { S3Module } from "@app/s3";
import { forwardRef, Module } from '@nestjs/common';
import { QuotaModule } from "@scan/quota/quota.module";
import { ScanController, ScanEventsController } from "@scan/scan/controllers";
import { ScanRepository } from "@scan/scan/repositories";
import { ScanCreationService, ScanCrudService, ScanEventsService, ScanUpdateService } from "@scan/scan/services";

@Module({
    imports    : [
        S3Module,
        forwardRef(() => QuotaModule)
    ],
    controllers: [ScanController, ScanEventsController],
    providers  : [
        ScanCrudService,
        ScanCreationService,
        ScanUpdateService,
        ScanEventsService,
        ScanRepository
    ],
    exports    : [ScanRepository],
})
export class ScanModule {
}
