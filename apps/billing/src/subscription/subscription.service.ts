import { Subscription } from '@app/interfaces';
import { PrismaService } from '@billing/database/prisma.service';
import { EventsService } from '@billing/events/events.service';
import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class SubscriptionService {
    constructor(
        private readonly prisma: PrismaService,
        private readonly eventsService: EventsService,
    ) {
    }

    /**
     * Create a new subscription for the given userId
     */
    async createSubscription(userId: string): Promise<Subscription> {
        // If an active subscription exists, return it
        const existing = await this.prisma.subscription.findFirst({
            where: { userId, isActive: true },
        });

        if (existing) return existing;
 
        const now = new Date();
        const expiresAt = new Date(now);
        expiresAt.setMonth(now.getMonth() + 1);

        const subscription = await this.prisma.subscription.create({
            data: {
                userId,
                isActive   : true,
                expiresAt,
                purchasedAt: now,
                price      : 0.0,
            },
        });

        // Emit subscription purchased event
        this.eventsService.emitSubscriptionPurchasedEvent(
            subscription.userId,
            subscription.id,
            subscription.expiresAt,
        );

        return subscription;
    }

    async getActiveSubscription(userId: string): Promise<Subscription> {
        const subscription = await this.prisma.subscription.findFirst({
            where: { userId, isActive: true },
        });

        if (!subscription) {
            throw new NotFoundException('Активная подписка не найдена');
        }

        return subscription;
    }

    async deactivateSubscription(userId: string): Promise<Subscription> {
        const subscription = await this.prisma.subscription.update({
            where: { userId },
            data : { isActive: false },
        }) as Subscription;

        if (!subscription) {
            throw new NotFoundException('Активная подписка не найдена');
        }

        const deactivatedAt = new Date();

        // Emit subscription deactivated event
        this.eventsService.emitSubscriptionDeactivatedEvent(
            subscription.userId,
            subscription.id,
            deactivatedAt,
        );

        return subscription;
    }
}
