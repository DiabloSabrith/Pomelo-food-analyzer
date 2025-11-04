import { GetGuestId, GetUserId, UserOrGuestGuard } from "@app/auth";
import { ScanGetQuota } from "@app/contracts";
import {
    Controller, Get, UseGuards,
} from '@nestjs/common';
import { QuotaService } from '../services';

@Controller('quota')
@UseGuards(UserOrGuestGuard)
export class QuotaController {
    constructor(
        private readonly quotaService: QuotaService,
    ) {
    }

    @Get()
    async getUserQuota(
        @GetGuestId() guestId?: string,
        @GetUserId() userId?: string,
    ): Promise<ScanGetQuota.Response> {
        return {
            quota: await this.quotaService.getOrCreateQuota({
                userId,
                guestId
            })
        }
    }
}
