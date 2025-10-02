import { UserOrGuest } from "@app/auth";
import { ForbiddenException, forwardRef, Inject, Injectable, Logger, UnauthorizedException } from '@nestjs/common';
import { Cron } from "@nestjs/schedule";
import { QuotaRepository } from "@scan/quota";
import { ScanRepository } from "@scan/scan/repositories";
import { QuotaEntity } from "../entities";

@Injectable()
export class QuotaService {
    private readonly logger = new Logger(QuotaService.name);

    constructor(
        @Inject(forwardRef(() => ScanRepository))
        // private readonly scanRepository: ScanRepository,
        private readonly quotaRepository: QuotaRepository,
    ) {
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

    private async hasActiveSubscription(userId: string): Promise<boolean> {
        return false;
    }

    @Cron('0 0 * * *', {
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
