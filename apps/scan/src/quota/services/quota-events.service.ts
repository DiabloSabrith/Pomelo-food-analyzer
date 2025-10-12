import { BillingSubscriptionDeactivated, BillingSubscriptionPurchased, ScanStatusChanged } from "@app/contracts";
import { Injectable } from '@nestjs/common';
import { QuotaEntity } from "@scan/quota/entities";
import { QuotaRepository } from "@scan/quota/repositories";
import { QuotaService } from "@scan/quota/services/quota.service";
import { ScanRepository } from "@scan/scan/repositories";
import { Prisma } from "../../../prisma/generated/client";

@Injectable()
export class QuotaEventsService {
    constructor(
        private readonly quotaRepository: QuotaRepository,
        private readonly quotaService: QuotaService,
        private readonly scanRepository: ScanRepository,
    ) {
    }

    /**
     * Handle event when scan status has been changed
     * to rollback quota usage if it's failed.
     */
    async handleScanStatusChanged(data: ScanStatusChanged.Payload) {
        // Define the failed statuses
        const failedStatuses = [
            ScanStatusChanged.Statuses.RECOGNITION_FAILED,
            ScanStatusChanged.Statuses.ANALYSIS_FAILED,
            ScanStatusChanged.Statuses.FAILED,
        ] as const;

        // If the status is one of the failed statuses, rollback the quota usage
        if (!failedStatuses.includes(data.status as typeof failedStatuses[number])) return;

        // Find userId | guestId by scanId
        const scan = await this.scanRepository.findOne(data.scanId);

        // Find quota in db
        const quota = await this.quotaService.getOrCreateQuota({
            userId: scan?.userId ?? undefined,
            guestId: scan?.guestId ?? undefined,
        });

        // Refund balance
        const quotaEntity = new QuotaEntity(quota).refundScan();
        await this.quotaRepository.update(quotaEntity);
    }

    /**
     * Handle event when user buys a subscription,
     * setting quota to the subscription's quota.
     */
    async handleBuySubscription(data: BillingSubscriptionPurchased.Payload) {
        // Find quota in db
        const quota = await this.quotaService.getOrCreateQuota({
            userId: data.userId
        });

        // Change quota to the subscription's quota
        const quotaEntity = new QuotaEntity(quota).initAsSubscriber();
        await this.quotaRepository.update(quotaEntity);
    }

    /**
     * Handle event when user's subscription deactivated,
     * setting quota to the user's quota.
     */
    async handleDeactivateSubscription(data: BillingSubscriptionDeactivated.Payload) {
        // Find quota in db
        const quota = await this.quotaService.getOrCreateQuota({
            userId: data.userId
        });

        // Change quota to the subscription's quota
        const quotaEntity = new QuotaEntity(quota).initAsUser();
        await this.quotaRepository.update(quotaEntity);
    }
}
