import { ForbiddenException, Injectable, Logger, UnauthorizedException } from '@nestjs/common';
import { Cron } from "@nestjs/schedule";
import { QuotaEntity } from "@scan/scan/entities";
import { QuotaRepository, ScanRepository } from "@scan/scan/repositories";

type UserOrGuest = {
    guestId?: string;
    userId?: string;
}

// TODO - maybe make a QuotaModule?

@Injectable()
export class QuotaService {
    private readonly logger = new Logger(QuotaService.name);

    constructor(
        private readonly scanRepository: ScanRepository,
        private readonly quotaRepository: QuotaRepository,
    ) {
    }

    /**
     * Remove guestId from all scans and assign them to the specified userId.
     */
    async transferGuestScansToUser({ guestId, userId }: UserOrGuest) {
        if (!guestId || !userId) return;

        const { count } = await this.scanRepository.updateGuestToUser(guestId, userId);
        console.log(`Transferred ${count} scans from guest ${guestId} to user ${userId}`)
    }

    /**
     * Return quotaEntity from db by UserId|GuestId or create a new one if not exists.
     */
    async getOrCreateQuota({ guestId, userId }: UserOrGuest) {
        // Auth user has priority
        if (userId) {
            let quota = await this.quotaRepository.findByUserId(userId);

            if (!quota) {
                // Default quota for new user
                quota = await this.quotaRepository.create(
                    new QuotaEntity({ userId }).initAsUser()
                );
            }

            return new QuotaEntity(quota);
        }

        if (guestId) {
            let quota = await this.quotaRepository.findByGuestId(guestId);
            if (!quota) {
                // Default quota for new guest
                quota = await this.quotaRepository.create(
                    new QuotaEntity({ guestId }).initAsGuest()
                );
            }
            return new QuotaEntity(quota);
        }

        throw new UnauthorizedException('Пройдите процесс авторизации');
    }

    /**
     * Throw error if no quota available
     * or return user's\guest's quotaEntity.
     */
    async assertQuota({ guestId, userId }: UserOrGuest) {
        const quotaEntity = await this.getOrCreateQuota({
            userId,
            guestId
        });
        const canCreateScan = quotaEntity.haveEnoughQuota();

        // Check user or guest quota
        if (!canCreateScan) {
            // Ask guest to register
            if (!userId) throw new ForbiddenException(
                'Войдите в аккаунт, чтобы продолжить сканирование'
            );

            // Ask user to subscribe
            else throw new ForbiddenException(
                `У вас закончились сканы. Новые сканы появятся завтра. Или вы можете оформить подписку Pomelo Plus и получить безлимитный доступ! `
            );
        }

        return quotaEntity;
    }

    // DEPRECATED???
    // /**
    //  * Return object with quota limits and permissions.
    //  */
    // async getQuota(data: UserOrGuest): Promise<ScanGetQuota.Response> {
    //     const hasSubscription = data.userId ? await this.hasActiveSubscription(data.userId) : false;
    //
    //     // Depending on the user type and subscription status, set the total quota
    //     let total = 0;
    //     if (data.userId && hasSubscription) total = Infinity;
    //     else if (data.userId) total = USER_SCANS_PER_DAY
    //     else if (data.guestId) total = MAX_GUEST_SCANS;
    //     else total = 0;
    //
    //     // Calculate quota used
    //     let used = total;
    //     // if (data.userId) used = await this.scanRepository.getUserScansCount(data.userId);
    //     // else if (data.guestId) used = await this.guestScanCounterRepository.getGuestScansCount(data.guestId);
    //
    //     const remaining = Math.max(0, total - used);
    //
    //     // AI analysis is available only for users with subscription
    //     const aiAnalysisAvailable = hasSubscription;
    //
    //     // Guests can't view all ingredients
    //     const canViewAllIngredients = !!data.userId;
    //
    //     return {
    //         quota: {
    //             total,
    //             used,
    //             remaining,
    //         },
    //         aiAnalysisAvailable,
    //         canViewAllIngredients,
    //     };
    // }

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

    @Cron('* * * * *', {
        // @Cron('0 0 * * *', {
        name    : 'daily-quota-refill',
        timeZone: 'Europe/Moscow',
    })
    async handleDailyQuotaRefill() {
        try {
            const updatedCount = await this.quotaRepository.refillAllQuotas();

            this.logger.log(`Successfully refilled quotas for ${updatedCount} records`);
        } catch (error) {
            this.logger.error('Failed to refill quotas', error);
        }
    }
}