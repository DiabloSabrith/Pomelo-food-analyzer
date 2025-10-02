import { ScanUpdate } from "@app/contracts";
import { ScanCompositionChanged } from "@app/contracts/scan/scan-composition.changed";
import { ScanPhotoSubmitted } from "@app/contracts/scan/scan.photo-submitted";
import { ScanStatusChanged } from "@app/contracts/scan/scan.status-changed";
import { ScanStatus } from "@app/interfaces";
import { S3Service } from "@app/s3";
import { forwardRef, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { ClientKafka } from "@nestjs/microservices";
import { PrismaService } from "@scan/database/prisma.service";
import { QuotaRepository, QuotaService } from "@scan/quota";
import { ScanEntity } from "@scan/scan/entities";
import { ScanRepository } from "@scan/scan/repositories";
import { firstValueFrom } from "rxjs";

@Injectable()
export class ScanUpdateService {
    constructor(
        private readonly scanRepository: ScanRepository,
        @Inject(forwardRef(() => QuotaService))
        private readonly quotaService: QuotaService,
        @Inject(forwardRef(() => QuotaRepository))
        private readonly quotaRepository: QuotaRepository,
        private readonly s3Service: S3Service,
        private readonly prismaService: PrismaService,
        @Inject('KAFKA_SERVICE') private readonly kafkaService: ClientKafka,
    ) {
    }

    /**
     * Update scan data.
     * - If composition changed, then reanalyze them
     * - If type is updated, then we must rerun text recognition on image based on new scan.type.
     */
    async update(scanId: string, updateScanDto: ScanUpdate.Request) {
        const scan = await this.scanRepository.findOne(scanId);
        if (!scan) throw new NotFoundException(`Скан с id=${scanId} не найден`);

        const scanEntity = new ScanEntity(scan)
            .setName(updateScanDto.name)
            .setType(updateScanDto.type)
            .setComposition(updateScanDto.composition)
        ;

        // If composition changed, then reanalyze them
        if (updateScanDto.composition) {
            scanEntity.setStatus(ScanStatus.RECOGNIZED);

            // Change status
            await firstValueFrom(this.kafkaService.emit<void, ScanStatusChanged.Payload>(ScanStatusChanged.topic, {
                scanId: scanEntity.id,
                status: ScanStatusChanged.Statuses.ANALYSIS_PENDING,
            }));

            // Send data to product-analyzer microservice
            await firstValueFrom(this.kafkaService.emit<void, ScanCompositionChanged.Payload>(ScanCompositionChanged.topic, {
                scanId     : scanEntity.id,
                type       : scanEntity.type,
                composition: scanEntity.composition
            }));
        }

        // If type is updated, but composition is not,
        // then we must rerun text recognition on image based on new scan.type
        if (updateScanDto.type && !updateScanDto.composition) {
            scanEntity.setStatus(ScanStatus.CREATED);

            // Change status
            await firstValueFrom(this.kafkaService.emit<void, ScanStatusChanged.Payload>(ScanStatusChanged.topic, {
                scanId: scanEntity.id,
                status: ScanStatusChanged.Statuses.RECOGNITION_PENDING,
            }));

            // Send data to OCR microservice
            await firstValueFrom(this.kafkaService.emit<void, ScanPhotoSubmitted.Payload>(ScanPhotoSubmitted.topic, {
                scanId               : scanEntity.id,
                type                 : scanEntity.type,
                photoUrl             : scanEntity.photoUrl,
                isAiAnalysisAvailable: true
            }));
        }

        // Update record in database
        const updatedScan = await this.scanRepository.update(scanEntity);

        return updatedScan;
    }
}
