import {
    BillingSubscriptionDeactivated,
    BillingSubscriptionPurchased,
    ScanStatusChanged
} from "@app/contracts";
import {
    Controller,
} from '@nestjs/common';
import { EventPattern } from "@nestjs/microservices";
import { QuotaEventsService } from "@scan/quota/services/quota-events.service";

@Controller()
export class QuotaEventsController {
    constructor(
        private readonly quotaEventsService: QuotaEventsService,
    ) {
    }

    @EventPattern(ScanStatusChanged.topic)
    handleOrderStatusChanged(data: ScanStatusChanged.Payload) {
        this.quotaEventsService.handleScanStatusChanged(data);
    }

    @EventPattern(BillingSubscriptionPurchased.topic)
    handleBuySubscription(data: BillingSubscriptionPurchased.Payload) {
        this.quotaEventsService.handleBuySubscription(data);
    }

    @EventPattern(BillingSubscriptionDeactivated.topic)
    handleDeactivateSubscription(data: BillingSubscriptionDeactivated.Payload) {
        this.quotaEventsService.handleDeactivateSubscription(data);
    }
}
