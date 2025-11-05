import { DeleteObjectCommand, GetObjectCommand, PutObjectCommand, S3Client } from '@aws-sdk/client-s3';
import { Injectable, StreamableFile } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class S3Service {
    private s3Client: S3Client;
    private bucketName: string;
    private apiUrl: string;
    private endpoint: string;

    constructor(private configService: ConfigService) {
        this.bucketName = this.configService.get<string>('S3_BUCKET_NAME', '');
        this.apiUrl = this.configService.get<string>('API_URL', '');
        this.endpoint = this.configService.get<string>('S3_ENDPOINT', '')

        this.s3Client = new S3Client({
            endpoint   : this.endpoint,
            region     : this.configService.get<string>('S3_REGION', 'auto'),
            credentials: {
                accessKeyId    : this.configService.get<string>('S3_ACCESS_KEY', ''),
                secretAccessKey: this.configService.get<string>('S3_SECRET_KEY', ''),
            },
            // forcePathStyle: true, // Important for MinIO compatibility
        });
    }

    /**
     * Upload a file to S3 bucket.
     * @param file - The file to upload.
     * @param pathPrefix - Optional prefix for the file path in the bucket (don't forget / for directory).
     */
    async uploadFile(
        file: Express.Multer.File,
        pathPrefix: string = '',
    ): Promise<{ filePath: string; url: string }> {
        const fileExtension = file.originalname.split('.').pop();
        const fileName = `${uuidv4()}.${fileExtension}`;
        const filePath = `${pathPrefix}${fileName}`;

        const command = new PutObjectCommand({
            Bucket     : this.bucketName,
            Key        : filePath,
            Body       : file.buffer,
            ContentType: file.mimetype,
        });

        await this.s3Client.send(command);

        // @deprecated
        // Pomelo migrated to Yandex cloud storage with public buckets
        // For MinIO private bucket access via API gateway and this.getFileStream()
        // const url = `${this.apiUrl}/storage/${filePath}`;

        // Yandex cloud storage public URL
        const url = `${this.endpoint}/${this.bucketName}/${filePath}`;

        return { filePath, url };
    }

    /**
     * Get a file from S3 bucket as a streamable file.
     * Use it for private files download.
     * @param filePath
     */
    async getFileStream(filePath: string) {
        const command = new GetObjectCommand({
            Bucket: this.bucketName,
            Key   : filePath,
        });

        const response = await this.s3Client.send(command);
        return new StreamableFile(
            response.Body as any,
            {
                type       : response.ContentType || 'application/octet-stream',
                disposition: 'inline'
            }
        );
    };

    async deleteFile(filePath: string): Promise<void> {
        const command = new DeleteObjectCommand({
            Bucket: this.bucketName,
            Key   : filePath,
        });

        await this.s3Client.send(command);
    }
}