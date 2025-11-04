import { ScanCompositionSubmitted, ScanCreate } from "@app/contracts";
import { ScanPhotoSubmitted } from "@app/contracts/scan/scan.photo-submitted";
import { ScanStatusChanged } from "@app/contracts/scan/scan.status-changed";
import { S3Service } from "@app/s3";
import { forwardRef, Inject, Injectable } from '@nestjs/common';
import { ClientKafka } from "@nestjs/microservices";
import { PrismaService } from "@scan/database/prisma.service";
import { QuotaRepository } from "@scan/quota/repositories";
import { QuotaService } from "@scan/quota/services";
import { ScanEntity } from "@scan/scan/entities";
import { ScanRepository } from "@scan/scan/repositories";
import { firstValueFrom } from "rxjs";

@Injectable()
export class ScanCreationService {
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
        const quotaEntity = await this.quotaService.assertQuota({ userId: params.userId, guestId: params.guestId });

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
                scanId            : scanEntity.id,
                type              : scanEntity.type,
                photoUrl          : scanEntity.photoUrl,
                aiAnalysisRequired: true,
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
        const quotaEntity = await this.quotaService.assertQuota({ userId: params.userId, guestId: params.guestId });

        const scanEntity = new ScanEntity({
            ...createScanDto,
            userId : params.userId,
            guestId: params.guestId,
            aiAnalysis: quotaEntity.aiAnalysisAvailable ? null : "" // Null - AiAnalysis will be performed, "" - AiAnalysis is ready
        });

        // Join queries to one transaction
        const { result, quota } = await this.prismaService.$transaction(async (tx) => {
            // Save scan to db
            const result = await this.scanRepository.create(scanEntity, tx);
            scanEntity.id = result.id;

            // Decrease quota remaining balance and get updated quota
            const quota = await this.quotaRepository.update(
                quotaEntity.spendQuota(),
                tx
            );

            return {
                result,
                quota
            };
        });

        // Use setTimeout to delay the emission of the event
        // To client will be able to subscribe to SSE scan status updates.
        setTimeout(async () => {
            await firstValueFrom(this.kafkaService.emit<void, ScanStatusChanged.Payload>(ScanStatusChanged.topic, {
                scanId: scanEntity.id,
                status: ScanStatusChanged.Statuses.ANALYSIS_PENDING,
            }));

            await firstValueFrom(this.kafkaService.emit<void, ScanStatusChanged.Payload>(ScanStatusChanged.topic, {
                scanId: scanEntity.id,
                status: ScanStatusChanged.Statuses.AI_ANALYSIS_PENDING,
            }));

            this.kafkaService.emit<void, ScanCompositionSubmitted.Payload>(ScanCompositionSubmitted.topic, {
                scanId            : scanEntity.id,
                type              : scanEntity.type,
                composition       : scanEntity.composition,
                aiAnalysisRequired: quotaEntity.aiAnalysisAvailable
            });
        }, 250);

        return result;
    }
}
