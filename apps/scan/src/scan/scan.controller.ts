import { GetGuestId, GetUserId } from "@app/auth";
import {
    AccountUserCreated,
    ProductAnalyzerAnalyzed,
    ScanCreate,
    ScanDelete,
    ScanGetMyScans,
    ScanUpdate
} from "@app/contracts";
import {
    IngredientsRecognitionRecognized
} from "@app/contracts/ingredients-recognition/ingredients-recognition.recognized";
import { ScanGetScan } from "@app/contracts/scan/scan.get-scan";
import { ScanGetScans } from "@app/contracts/scan/scan.get-scans";
import {
    BadRequestException,
    Body,
    Controller,
    Delete,
    Get,
    Param,
    Patch,
    Post,
    Query, UnauthorizedException,
    UploadedFile,
    UseInterceptors
} from '@nestjs/common';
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

    // @Get('users/:userId/scans')
    // async getScansByUserId(
    //     @Param('userId') userId: string,
    // ): Promise<ScanGetScansByUserId.Response> {
    //     return {
    //         scans: await this.scanService.findAllByUserId(userId)
    //     }
    // }

    @Get('scans/my')
    async getMyScans(
        @Query() dto: ScanGetMyScans.Request,
        @GetUserId() userId?: string,
        @GetGuestId() guestId?: string,
    ): Promise<ScanGetMyScans.Response> {
        if (!userId && !guestId) throw new BadRequestException('Пройдите процесс аутентификации. Передайте в cookie guestId или userId');

        return await this.scanService.paginateAllByUserOrGuestId(
            dto,
            { userId, guestId }
        )
    }


    @Get('scans/:scanId')
    async findOne(@Param('scanId') scanId: string): Promise<ScanGetScan.Response> {
        return {
            scan: await this.scanService.findOne(scanId)
        };
    }

    @Post('scans')
    @UseInterceptors(FileInterceptor('photo', {
        limits: { fileSize: 10 * 1024 * 1024 }, // 10 MB
    }))
    async create(
        @Body() createScanDto: ScanCreate.Request,
        @UploadedFile() photo: Express.Multer.File,
        @GetUserId() userId?: string,
        @GetGuestId() guestId?: string,
    ): Promise<ScanCreate.Response> {
        if (!userId && !guestId) throw new BadRequestException('Пройдите процесс аутентификации. Передайте в cookie guestId или userId');

        return {
            scan: await this.scanService.create(createScanDto, {
                photo,
                userId,
                guestId
            })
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

    @Delete(':scanId')
    async remove(@Param('scanId') scanId: string): Promise<ScanDelete.Response> {
      return this.scanService.remove(scanId);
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

    @EventPattern(AccountUserCreated.topic)
    async handleUserCreated(data: AccountUserCreated.Payload) {
        console.log(data);
        // await this.scanService.handleCompositionRecognized(data);
    }
}
