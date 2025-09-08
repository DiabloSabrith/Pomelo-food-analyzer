import { S3Module } from "@app/s3";
import { Module } from '@nestjs/common';
import { ScanRepository } from "@scan/scan/scan.repository";
import { ScanController } from './scan.controller';
import { ScanService } from './scan.service';

@Module({
    imports: [
        S3Module,

    ],
    controllers: [ScanController],
    providers: [ScanService, ScanRepository],
    exports: [ScanService],
})
export class ScanModule {
}
