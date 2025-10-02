import {
    Controller,
    forwardRef,
    Inject,
} from '@nestjs/common';
import { QuotaService } from '../services';
import { ScanUpdateService } from '@scan/scan/services';

@Controller('quota')
export class QuotaController {
    constructor(
        private readonly quotaService: QuotaService,
    ) {
    }

    // @Get('quota')
    // async getUserQuota(
    //     @GetGuestId() guestId?: string,
    //     @GetUserId() userId?: string,
    // ): Promise<ScanGetQuota.Response> {
    //     return this.quotaService.getQuota({
    //         userId,
    //         guestId
    //     });
    // }
}
