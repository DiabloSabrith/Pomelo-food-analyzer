import { AccountUserCreated } from "@app/contracts";
import {
    Controller,
} from '@nestjs/common';
import { EventPattern } from "@nestjs/microservices";
import { QuotaService } from '../services';

@Controller()
export class QuotaEventsController {
    constructor(
        private readonly quotaService: QuotaService,
    ) {
    }

    // @EventPattern(AccountUserCreated.topic)
    // async handleUserCreated(data: AccountUserCreated.Payload) {
    //     await this.quotaService.transferGuestScansToUser({
    //         userId: data.userId,
    //         guestId: data.guestId,
    //     });
    // }
}
