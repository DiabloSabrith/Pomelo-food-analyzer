import { Injectable } from '@nestjs/common';

interface QuotaCheckResult {
    canCreate: boolean;
    remaining: number;
    totalLimit: number;
}

@Injectable()
export class ScanQuotaService {
    constructor(

    ) {}


    async transferGuestScansToUser(guestId: string, userId: string): Promise<number> {
        const guestScans = await this.scanRepository.find({ where: { ownerId: null, isGuest: true } });
        const transferred = guestScans.length;
        await this.scanRepository.update(
            { id: guestScans.map(s => s.id) },
            { ownerId: userId, isGuest: false }
        );
        return transferred;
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