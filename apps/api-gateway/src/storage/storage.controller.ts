import {BadRequestException, Controller, Get, NotFoundException, Param, StreamableFile} from '@nestjs/common';
import {S3Service} from "@app/s3";

/**
 * Controller to handle file retrieval from S3 storage MinIO.
 * Provides an endpoint to fetch private files based on their path.
 *
 * NOTICE:
 * Pomelo migrated to Yandex cloud storage with public buckets.
 * This controller is kept for compatibility with existing file paths that used minio.
 */
@Controller('storage')
export class StorageController {
    constructor(private readonly s3Service: S3Service) {}

    @Get('*path')
    async getFile(@Param('path') filePath: string) {
        filePath = filePath.replace(/,/, '/');

        if (!filePath) {
            throw new BadRequestException('File path is required after /storage/');
        }

        try {
            return await this.s3Service.getFileStream(filePath);
        } catch (error) {
            throw new NotFoundException(`File with path ${filePath} not found`);
        }
    }
}
