import { IngredientsRecognitionAiAnalysed, ProductAnalyzerAnalyzed, ScanCompositionSubmitted } from "@app/contracts";
import {
    IngredientsRecognitionRecognized
} from "@app/contracts/ingredients-recognition/ingredients-recognition.recognized";
import { ScanCompositionChanged } from "@app/contracts/scan/scan-composition.changed";
import { ScanStatusChanged } from "@app/contracts/scan/scan.status-changed";
import { ScanStatus } from "@app/interfaces";
import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { ClientKafka } from "@nestjs/microservices";
import { ScanEntity } from "@scan/scan/entities";
import { ScanRepository } from "@scan/scan/repositories";

@Injectable()
export class ScanEventsService {
    constructor(
        private readonly scanRepository: ScanRepository,
        @Inject('KAFKA_SERVICE') private readonly kafkaService: ClientKafka,
    ) {
    }

    /**
     * Handle event when scan status has been changed.
     * (P.S Some statuses are handled in other handlers)
     */
    async handleScanStatusChanged(data: ScanStatusChanged.Payload) {
        // Map kafka scan processing status -> db scan status
        const mappedStatus: ScanStatus = {
            [ScanStatusChanged.Statuses.RECOGNITION_FAILED]: ScanStatus.RECOGNITION_FAILED,
            [ScanStatusChanged.Statuses.AI_ANALYSIS_FAILED]: ScanStatus.AI_ANALYSIS_FAILED,
            [ScanStatusChanged.Statuses.ANALYSIS_FAILED]   : ScanStatus.ANALYSIS_FAILED,
        }[data.status];

        // No status to update in db
        if (!mappedStatus) return;

        const scan = await this.scanRepository.update({
            id    : data.scanId,
            status: mappedStatus
        });
        if (!scan) throw new NotFoundException(`Скан с id=${data.scanId} не найден`);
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

        this.kafkaService.emit<void, ScanCompositionSubmitted.Payload>(ScanCompositionSubmitted.topic, {
            scanId     : scanEntity.id,
            type       : scanEntity.type,
            composition: scanEntity.composition
        });
    }

    /**
     * Handle event when text composition has been analyzed by AI.
     * Save AiAnalysis.
     */
    async handleAiAnalyzed(data: IngredientsRecognitionAiAnalysed.Payload) {
        const scan = await this.scanRepository.findOne(data.scanId);
        if (!scan) throw new NotFoundException(`Скан с id=${data.scanId} не найден`);

        const scanEntity = new ScanEntity(scan);

        scanEntity.setAiAnalysis(data.aiAnalysis);
        const isCompleted = scanEntity.isCompleted();
        scanEntity.setStatus(isCompleted ? ScanStatus.COMPLETED : ScanStatus.AI_ANALYZED);
        console.log(isCompleted, scanEntity)

        await this.scanRepository.update(scanEntity);

        if (isCompleted)
            this.kafkaService.emit<void, ScanStatusChanged.Payload>(ScanStatusChanged.topic, {
                scanId: scan.id,
                status: ScanStatusChanged.Statuses.COMPLETED,
            });
    }

    /**
     * Handle event when product has been analyzed.
     */
    async handleAnalyzed(data: ProductAnalyzerAnalyzed.Payload) {
        const scan = await this.scanRepository.findOne(data.scanId);
        if (!scan) throw new NotFoundException(`Скан с id=${data.scanId} не найден`);

        const scanEntity = new ScanEntity(scan);

        scanEntity.setAnalysis(data.analysisResult)
        const isCompleted = scanEntity.isCompleted();
        scanEntity.setStatus(isCompleted ? ScanStatus.COMPLETED : ScanStatus.ANALYZED);

        console.log(isCompleted, scanEntity)

        await this.scanRepository.update(scanEntity);

        if (isCompleted)
            this.kafkaService.emit<void, ScanStatusChanged.Payload>(ScanStatusChanged.topic, {
                scanId: scan.id,
                status: ScanStatusChanged.Statuses.COMPLETED,
            });
    }
}
