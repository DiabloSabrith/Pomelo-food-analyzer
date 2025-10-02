import {
    Controller,
} from '@nestjs/common';
import { QuotaService } from '../services';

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
