import { Injectable } from '@nestjs/common';
import { ScanRepository } from "@scan/scan/repositories";

interface QuotaCheckResult {
    canCreate: boolean;
    remaining: number;
    totalLimit: number;
}

@Injectable()
export class ScanQuotaService {
    constructor(
        private readonly scanRepository: ScanRepository,
    ) {}

    async transferGuestScansToUser(guestId: string, userId: string) {
        console.log(guestId, userId)
        const {count} = await this.scanRepository.updateGuestToUser(guestId, userId);
        console.log(`Transferred ${count} scans from guest ${guestId} to user ${userId}`)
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