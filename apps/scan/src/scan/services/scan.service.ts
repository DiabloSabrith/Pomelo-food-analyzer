import { ProductAnalyzerAnalyzed, ScanCreate, ScanGetMyScans, ScanUpdate } from "@app/contracts";
import {
    IngredientsRecognitionRecognized
} from "@app/contracts/ingredients-recognition/ingredients-recognition.recognized";
import { ScanCompositionChanged } from "@app/contracts/scan/scan-composition.changed";
import { ScanPhotoSubmitted } from "@app/contracts/scan/scan.photo-submitted";
import { ScanStatusChanged } from "@app/contracts/scan/scan.status-changed";
import { Scan, ScanStatus } from "@app/interfaces";
import { S3Service } from "@app/s3";
import { ForbiddenException, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { ClientKafka } from "@nestjs/microservices";
import { PrismaService } from "@scan/database/prisma.service";
import { ScanEntity } from "@scan/scan/entities";
import { QuotaRepository, ScanRepository } from "@scan/scan/repositories";
import { QuotaService } from "@scan/scan/services/quota.service";
import { firstValueFrom } from "rxjs";

@Injectable()
export class ScanService {
    constructor(
        private readonly scanRepository: ScanRepository,
        private readonly quotaService: QuotaService,
        private readonly quotaRepository: QuotaRepository,
        private readonly s3Service: S3Service,
        private readonly prismaService: PrismaService,
        @Inject('KAFKA_SERVICE') private readonly kafkaService: ClientKafka,
    ) {
    }

    findAll() {
        return this.scanRepository.findAll();
    }

    async findOne(scanId: string) {
        const scan = await this.scanRepository.findOne(scanId);
        if (!scan)
            throw new NotFoundException(`Скан с id=${scanId} не найден`);

        return scan;
    }

    async paginateAllByUserOrGuestId(
        { limit = 15, cursor }: ScanGetMyScans.Request,
        { userId, guestId }: { userId?: string, guestId?: string }
    ): Promise<ScanGetMyScans.Response> {
        const scans = await this.scanRepository.paginateAllByUserOrGuestId({
            limit,
            cursor,
            userId,
            guestId
        });

        const hasMore = scans.length > limit;
        const scansList = hasMore ? scans.slice(0, limit) : scans;
        const nextCursor = hasMore ? scansList[scansList.length - 1].id : null;

        return {
            scans: scansList,
            nextCursor,
            hasMore,
        };
    }

    async create(
        createScanDto: ScanCreate.Request,
        params: {
            photo: Express.Multer.File,
            userId?: string,
            guestId?: string
        }
    ) {
        // Create from text of composition
        if (createScanDto.composition) return this.createFromText(createScanDto, params);

        // Create from photo
        else return this.createFromPhoto(createScanDto, params);
    }

    /**
     * Create new scan from photo.
     */
    private async createFromPhoto(
        createScanDto: ScanCreate.Request,
        params: {
            photo: Express.Multer.File,
            userId?: string,
            guestId?: string
        },
    ) {
        const quotaEntity = await this.quotaService.assertQuota({userId: params.userId, guestId: params.guestId});

        const scanEntity = new ScanEntity({
            ...createScanDto,
            userId : params.userId,
            guestId: params.guestId,
        });

        // Upload file to S3 and set photo URL
        const { url: photoUrl, filePath } = await this.s3Service.uploadFile(
            params.photo,
            "scans/"
        );
        scanEntity.setPhoto(photoUrl);

        // Join queries to one transaction
        const result = await this.prismaService.$transaction(async (tx) => {
            // Save scan to db
            const result = await this.scanRepository.create(scanEntity);
            scanEntity.id = result.id;

            // Decrease quota remaining balance
            await this.quotaRepository.update(
                quotaEntity.spendQuota()
            );

            return result;
        });

        // Use setTimeout to delay the emission of the event
        // To client will be able to subscribe to SSE scan status updates.
        setTimeout(async () => {
            await firstValueFrom(this.kafkaService.emit<void, ScanStatusChanged.Payload>(ScanStatusChanged.topic, {
                scanId: scanEntity.id,
                status: ScanStatusChanged.Statuses.RECOGNITION_PENDING,
            }));

            this.kafkaService.emit<void, ScanPhotoSubmitted.Payload>(ScanPhotoSubmitted.topic, {
                scanId               : scanEntity.id,
                type                 : scanEntity.type,
                photoUrl             : scanEntity.photoUrl,
                isAiAnalysisAvailable: true,
            });
        }, 250);

        return result;
    }

    /**
     * Create new scan from text of composition (manual scanner mode).
     */
    private async createFromText(
        createScanDto: ScanCreate.Request,
        params: { userId?: string, guestId?: string },
    ) {
        const quotaEntity = await this.quotaService.assertQuota({userId: params.userId, guestId: params.guestId});

        const scanEntity = new ScanEntity({
            ...createScanDto,
            userId : params.userId,
            guestId: params.guestId,
        });

        // Join queries to one transaction
        const result = await this.prismaService.$transaction(async (tx) => {
            // Save scan to db
            const result = await this.scanRepository.create(scanEntity, tx);
            scanEntity.id = result.id;

            // Decrease quota remaining balance
            await this.quotaRepository.update(
                quotaEntity.spendQuota(),
                tx
            );

            return result;
        });

        // Use setTimeout to delay the emission of the event
        // To client will be able to subscribe to SSE scan status updates.
        setTimeout(async () => {
            await firstValueFrom(this.kafkaService.emit<void, ScanStatusChanged.Payload>(ScanStatusChanged.topic, {
                scanId: scanEntity.id,
                status: ScanStatusChanged.Statuses.ANALYSIS_PENDING,
            }));

            this.kafkaService.emit<void, ScanCompositionChanged.Payload>(ScanCompositionChanged.topic, {
                scanId     : scanEntity.id,
                type       : scanEntity.type,
                composition: scanEntity.composition,
            });
        }, 250);

        return result;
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

    /**
     * Delete scan by id.
     */
    async remove(scanId: string) {
        return {
            scan: await this.scanRepository.delete(scanId)
        };
    }
}
