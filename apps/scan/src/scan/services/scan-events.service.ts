import { ProductAnalyzerAnalyzed } from "@app/contracts";
import {
    IngredientsRecognitionRecognized
} from "@app/contracts/ingredients-recognition/ingredients-recognition.recognized";
import { ScanCompositionChanged } from "@app/contracts/scan/scan-composition.changed";
import { ScanStatusChanged } from "@app/contracts/scan/scan.status-changed";
import { ScanStatus } from "@app/interfaces";
import { S3Service } from "@app/s3";
import { Inject, Injectable, NotFoundException, forwardRef } from '@nestjs/common';
import { ClientKafka } from "@nestjs/microservices";
import { PrismaService } from "@scan/database/prisma.service";
import { ScanEntity } from "@scan/scan/entities";
import { ScanRepository } from "@scan/scan/repositories";
import { QuotaService, QuotaRepository } from "@scan/quota";

@Injectable()
export class ScanEventsService {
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
     * Handle event when composition has been recognized from photo.
     * Save composition and AiAnalysis.
     * Initiate product analysis.
     */
    async handleCompositionRecognized(data: IngredientsRecognitionRecognized.Payload) {
        const scan = await this.scanRepository.findOne(data.scanId);
        if (!scan) throw new NotFoundException(`Скан с id=${data.scanId} не найден`);

        const scanEntity = new ScanEntity(scan);

        scanEntity.setStatus(ScanStatus.RECOGNIZED);
        scanEntity.setName(data.name);
        scanEntity.setComposition(data.composition);
        scanEntity.setEnergyValue(data.energyValue);
        scanEntity.setAiAnalysis(data.aiAnalysis);

        await this.scanRepository.update(scanEntity);

        this.kafkaService.emit<void, ScanStatusChanged.Payload>(ScanStatusChanged.topic, {
            scanId: scan.id,
            status: ScanStatusChanged.Statuses.ANALYSIS_PENDING,
        });

        this.kafkaService.emit<void, ScanCompositionChanged.Payload>(ScanCompositionChanged.topic, {
            scanId     : scanEntity.id,
            type       : scanEntity.type,
            composition: scanEntity.composition
        });
    }

    /**
     * Handle event when product has been analyzed.
     */
    async handleAnalyzed(data: ProductAnalyzerAnalyzed.Payload) {
        const scan = await this.scanRepository.findOne(data.scanId);
        if (!scan) throw new NotFoundException(`Скан с id=${data.scanId} не найден`);

        const scanEntity = new ScanEntity(scan);

        scanEntity.setStatus(ScanStatus.COMPLETED);
        scanEntity.setAnalysis(data.analysisResult);

        await this.scanRepository.update(scanEntity);

        this.kafkaService.emit<void, ScanStatusChanged.Payload>(ScanStatusChanged.topic, {
            scanId: scan.id,
            status: ScanStatusChanged.Statuses.COMPLETED,
        });
    }
}
