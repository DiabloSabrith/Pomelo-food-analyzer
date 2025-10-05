import { GetGuestId, GetUserId, UserOrGuestGuard } from "@app/auth";
import {
    ScanCreate,
    ScanDelete,
    ScanGetMyScans,
    ScanUpdate
} from "@app/contracts";
import { ScanGetScan } from "@app/contracts/scan/scan.get-scan";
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
    UseGuards,
    UseInterceptors
} from '@nestjs/common';
import { FileInterceptor } from "@nestjs/platform-express";
import { QuotaService } from "@scan/quota/services";
import { ScanCreationService, ScanCrudService, ScanUpdateService } from '../services';

@Controller('scans')
export class ScanController {
    constructor(
        private readonly scanCrudService: ScanCrudService,
        private readonly scanCreationService: ScanCreationService,
        private readonly scanUpdateService: ScanUpdateService,
        private readonly quotaService: QuotaService,
    ) {
    }

    // @Get()
    // async findAll(): Promise<ScanGetScans.Response> {
    //     return {
    //         scans: await this.scanCrudService.findAll()
    //     };
    // }

    // @Get('users/:userId/scans')
    // async getScansByUserId(
    //     @Param('userId') userId: string,
    // ): Promise<ScanGetScansByUserId.Response> {
    //     return {
    //         scans: await this.scanService.findAllByUserId(userId)
    //     }
    // }

    @Get('my')
    @UseGuards(UserOrGuestGuard)
    async getMyScans(
        @Query() dto: ScanGetMyScans.Request,
        @GetUserId() userId?: string,
        @GetGuestId() guestId?: string,
    ): Promise<ScanGetMyScans.Response> {
        if (!userId && !guestId) {
            throw new BadRequestException('Пройдите процесс аутентификации. Передайте в cookie guestId или userId');
        }

        const quotaEntity = await this.quotaService.getOrCreateQuota({ userId, guestId });

        return await this.scanCrudService.paginateAllByUserOrGuestId(
            dto,
            { userId, guestId },
            quotaEntity
        )
    }


    @Get(':scanId')
    @UseGuards(UserOrGuestGuard)
    async findOne(
        @Param('scanId') scanId: string,
        @GetUserId() userId?: string,
        @GetGuestId() guestId?: string,
    ): Promise<ScanGetScan.Response> {
        const quotaEntity = await this.quotaService.getOrCreateQuota({ userId, guestId });

        return {
            scan: await this.scanCrudService.findOne(scanId, quotaEntity)
        };
    }

    @Post()
    @UseGuards(UserOrGuestGuard)
    @UseInterceptors(FileInterceptor('photo', {
        limits: { fileSize: 10 * 1024 * 1024 }, // 10 MB
    }))
    async create(
        @Body() createScanDto: ScanCreate.Request,
        @UploadedFile() photo: Express.Multer.File,
        @GetUserId() userId?: string,
        @GetGuestId() guestId?: string,
    ): Promise<ScanCreate.Response> {
        if (!userId && !guestId) throw new UnauthorizedException('Пройдите процесс аутентификации. Передайте в cookie guestId или userId');

        return {
            scan: await this.scanCreationService.create(createScanDto, {
                photo,
                userId,
                guestId
            })
        };
    }

    @Patch(':scanId')
    async update(
        @Param('scanId') scanId: string,
        @Body() updateScanDto: ScanUpdate.Request
    ): Promise<ScanUpdate.Response> {
        return {
            scan: await this.scanUpdateService.update(scanId, updateScanDto)
        };
    }

    @Delete(':scanId')
    async remove(@Param('scanId') scanId: string): Promise<ScanDelete.Response> {
        return this.scanCrudService.remove(scanId);
    }
}
