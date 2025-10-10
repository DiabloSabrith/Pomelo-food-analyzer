import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '@billing/database/prisma.service';
import { SubscriptionCreate } from '@app/contracts';
import { Subscription } from '@app/interfaces';

@Injectable()
export class SubscriptionService {
  constructor(private readonly prisma: PrismaService) {}

  // Create a new subscription for the given userId. Business logic lives here.
  async createSubscription(userId: string, dto?: SubscriptionCreate.Request): Promise<Subscription> {
    // Simple model: if an active subscription exists, return it
    const existing = await this.prisma.subscription.findFirst({
      where: { userId, isActive: true },
    });

    if (existing) {
      return existing;
    }

    const now = new Date();
    const expiresAt = new Date(now);
    expiresAt.setMonth(now.getMonth() + 1); // Default to 1 month

    return this.prisma.subscription.create({
      data: {
        userId,
        isActive: true,
        startedAt: now,
        expiresAt,
        purchasedAt: now,
        price: 0.0,
      },
    });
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
    const subscription = await this.prisma.subscription.findFirst({
      where: { userId, isActive: true },
    });

    if (!subscription) {
      throw new NotFoundException('Активная подписка не найдена');
    }

    return this.prisma.subscription.update({
      where: { id: subscription.id },
      data: { isActive: false, deactivatedAt: new Date() },
    });
  }

  async renewSubscription(userId: string): Promise<Subscription> {
    const subscription = await this.prisma.subscription.findFirst({
      where: { userId, isActive: true },
    });

    if (!subscription) {
      throw new NotFoundException('Активная подписка не найдена');
    }

    const expiresAt = new Date(subscription.expiresAt);
    expiresAt.setMonth(expiresAt.getMonth() + 1); // Extend by 1 month

    return this.prisma.subscription.update({
      where: { id: subscription.id },
      data: { expiresAt },
    });
  }
}
