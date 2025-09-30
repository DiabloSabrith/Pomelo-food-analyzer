import { ScanGetQuota } from "@app/contracts";
import { Injectable } from '@nestjs/common';
import { GuestScansCounterRepository, ScanRepository } from "@scan/scan/repositories";

const MAX_GUEST_SCANS = 1;
const USER_SCANS_PER_DAY = 3;

type UserOrGuest = {
    guestId?: string;
    userId?: string;
}

@Injectable()
export class ScanQuotaService {
    constructor(
        private readonly scanRepository: ScanRepository,
        private readonly guestScanCounterRepository: GuestScansCounterRepository,
    ) {
    }

    /**
     * Remove guestId from all scans and assign them to the specified userId.
     */
    async transferGuestScansToUser({guestId, userId}: UserOrGuest) {
        if (!guestId || !userId) return;

        const { count } = await this.scanRepository.updateGuestToUser(guestId, userId);
        console.log(`Transferred ${count} scans from guest ${guestId} to user ${userId}`)
    }

    /**
     * Return object with quota limits and permissions.
     */
    async getQuota(data: UserOrGuest): Promise<ScanGetQuota.Response> {
        const hasSubscription = data.userId ? await this.hasActiveSubscription(data.userId) : false;

        // Depending on the user type and subscription status, set the total quota
        let total = 0;
        if (data.userId && hasSubscription) total = Infinity;
        else if (data.userId) total = USER_SCANS_PER_DAY
        else if (data.guestId) total = MAX_GUEST_SCANS;
        else total = 0;

        // Calculate quota used
        let used = total;
        if (data.userId) used = await this.scanRepository.getUserScansCount(data.userId);
        else if (data.guestId) used = await this.guestScanCounterRepository.getGuestScansCount(data.guestId);

        const remaining = Math.max(0, total - used);

        // AI analysis is available only for users with subscription
        const aiAnalysisAvailable = hasSubscription;

        // Guests can't view all ingredients
        const canViewAllIngredients = !!data.userId;

        return {
            quota: {
                total,
                used,
                remaining,
            },
            aiAnalysisAvailable,
            canViewAllIngredients,
        };
    }

    // Return true if user or guest can create new scan.
    async canCreateScan(data: UserOrGuest) {
        const limits = await this.getQuota(data);
        return limits.quota.remaining > 0;
    }

    async useScanQuota(data: UserOrGuest) {
        if (data.userId) return this.useUserScanQuota(data.userId);
        if (data.guestId) return this.useGuestScanQuota(data.guestId);
    }

    private useUserScanQuota(userId: string) {
        // Usage is calculated from the user's scans count, so nothing to do here.
    }

    private async useGuestScanQuota(guestId: string) {
        await this.guestScanCounterRepository.incrementGuestScansCount(guestId);
    }

    // sanitizeScanForUser(scan: Scan, userId: string): Partial<Scan> {
    //     // Предполагаем, что hasSubscription проверяется отдельно или через инъекцию сервиса подписок
    //     const hasSubscription = this.hasActiveSubscription(userId); // Заглушка, реализуйте по вашему сервису подписок
    //     if (!hasSubscription) {
    //         // Скрываем sensitive поля, напр. detailedAnalysis, premiumFeatures
    //         const { detailedAnalysis, premiumFeatures, ...sanitized } = scan;
    //         return sanitized;
    //     }
    //     return scan;
    // }
    //
    //
    private async hasActiveSubscription(userId: string): Promise<boolean> {
        return false;
    }
}