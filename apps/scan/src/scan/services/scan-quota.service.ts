import { ScanGetQuota } from "@app/contracts";
import { Injectable } from '@nestjs/common';
import { GuestScansCounterRepository, ScanRepository } from "@scan/scan/repositories";

const MAX_GUEST_SCANS = 1;
const USER_SCANS_PER_DAY = 3;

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
    async transferGuestScansToUser(guestId: string, userId: string) {
        const { count } = await this.scanRepository.updateGuestToUser(guestId, userId);
        console.log(`Transferred ${count} scans from guest ${guestId} to user ${userId}`)
    }

    async getQuota(data: { userId?: string, guestId?: string }): Promise<ScanGetQuota.Response> {
        const hasSubscription = false;

        let total = 0;
        if (data.userId && hasSubscription) total = Infinity;
        else if (data.userId) total = USER_SCANS_PER_DAY
        else if (data.guestId) total = MAX_GUEST_SCANS;
        else total = 0;

        let used = total;
        if (data.userId) used = await this.scanRepository.getUserScansCount(data.userId);
        else if (data.guestId) used = await this.guestScanCounterRepository.getGuestScansCount(data.guestId);

        const remaining = Math.max(0, total - used);



        return {
            quota: {
                total,
                used,
                remaining,
            },
            aiAnalysisAvailable: true,
            canViewAllIngredients: true,
        };
    }

    // async checkGuestQuota(guestId: string): Promise<QuotaCheckResult> {
    //     const guestLimit = 5;
    //     const guestScansCount = await this.scanRepository.count({ where: { isGuest: true } });
    //     const remaining = Math.max(0, guestLimit - guestScansCount);
    //     return {
    //         canCreate: remaining > 0,
    //         remaining,
    //         totalLimit: guestLimit,
    //     };
    // }
    //
    //
    // async checkUserQuota(userId: string): Promise<QuotaCheckResult> {
    //     const userLimit = 50;
    //     const userScansCount = await this.scanRepository.count({ where: { ownerId: userId } });
    //     const remaining = Math.max(0, userLimit - userScansCount);
    //     return {
    //         canCreate: remaining > 0,
    //         remaining,
    //         totalLimit: userLimit,
    //     };
    // }
    //
    //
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
    // private hasActiveSubscription(userId: string): boolean {
    //     return false;
    // }
}