import { GetGuestId, GetUserId } from "@app/auth";
import { ScanGetQuota } from "@app/contracts";
import { ScanGetScans } from "@app/contracts/scan/scan.get-scans";
import {
    Controller,
    Get,
} from '@nestjs/common';
import { QuotaService, ScanService } from '../services';

@Controller('scans')
export class ScanQuotaController {
    constructor(
        private readonly scanService: ScanService,
        private readonly scanQuotaService: QuotaService,
    ) {
    }

    // @Get('quota')
    // async getUserQuota(
    //     @GetGuestId() guestId?: string,
    //     @GetUserId() userId?: string,
    // ): Promise<ScanGetQuota.Response> {
    //     return this.scanQuotaService.getQuota({
    //         userId,
    //         guestId
    //     });
    // }
}
