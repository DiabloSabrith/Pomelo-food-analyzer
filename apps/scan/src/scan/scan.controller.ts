import { ProductAnalyzerAnalyzed, ScanCreate, ScanGetScansByUserId, ScanUpdate } from "@app/contracts";
import {
    IngredientsRecognitionRecognized
} from "@app/contracts/ingredients-recognition/ingredients-recognition.recognized";
import { ScanGetScan } from "@app/contracts/scan/scan.get-scan";
import { ScanGetScans } from "@app/contracts/scan/scan.get-scans";
import { Body, Controller, Get, Param, Patch, Post, UploadedFile, UseInterceptors } from '@nestjs/common';
import { EventPattern } from "@nestjs/microservices";
import { FileInterceptor } from "@nestjs/platform-express";
import { ScanService } from './scan.service';

@Controller()
export class ScanController {
    constructor(private readonly scanService: ScanService) {
    }

    @Get('scans')
    async findAll(): Promise<ScanGetScans.Response> {
        return {
            scans: await this.scanService.findAll()
        };
    }

    @Get('users/:userId/scans')
    async getScansByUserId(
        @Param('userId') userId: string,
    ): Promise<ScanGetScansByUserId.Response> {
        return {
            scans: await this.scanService.findAllByUserId(userId)
        }
    }

    @Get('scans/:scanId')
    async findOne(@Param('scanId') scanId: string): Promise<ScanGetScan.Response> {
        return {
            scan: await this.scanService.findOne(scanId)
        };
    }

    @Post('scans')
    @UseInterceptors(FileInterceptor('photo'))
    async create(
        @Body() createScanDto: ScanCreate.Request,
        @UploadedFile(
            // new ParseFilePipe({
            //     validators: [
            //         new MaxFileSizeValidator({maxSize: 10 * 1024 * 1024}),
            //         new FileTypeValidator({fileType: 'image/*'}),
            //     ],
            // }),
        )
        photo: Express.Multer.File,
    ): Promise<ScanCreate.Response> {
        return {
            scan: await this.scanService.create(createScanDto, photo)
        };
    }

    @Patch('scans/:scanId')
    async update(
        @Param('scanId') scanId: string,
        @Body() updateScanDto: ScanUpdate.Request
    ): Promise<ScanUpdate.Response> {
        return {
            scan: await this.scanService.update(scanId, updateScanDto)
        };
    }

    @EventPattern(IngredientsRecognitionRecognized.topic)
    async handleCompositionRecognized(data: IngredientsRecognitionRecognized.Payload) {
        await this.scanService.handleCompositionRecognized(data);
    }

    @EventPattern(ProductAnalyzerAnalyzed.topic)
    async handleAnalyzed(data: ProductAnalyzerAnalyzed.Payload) {
        try {
            await this.scanService.handleAnalyzed(data);
        } catch (error) {
            // TODO 5 retries
            console.warn("Error during analysis:", error);
        }
    }


    //
    // @Delete(':id')
    // remove(@Param('id') id: string) {
    //   return this.scanService.remove(+id);
    // }
}
