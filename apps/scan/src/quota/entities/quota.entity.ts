import { Quota } from "@app/interfaces/quota.interface";
import { ForbiddenException } from '@nestjs/common';

const GUEST_DAILY_REFILL = 0;
const USER_DAILY_REFILL = 3;
const SUBSCRIBER_DAILY_REFILL = 100;

export class QuotaEntity implements Quota {
    id: string;
    userId: string | null;
    guestId: string | null;

    // Quota details
    balance: number;
    dailyRefill: number;

    // Permissions
    aiAnalysisAvailable: boolean;
    showAllIngredients: boolean;

    createdAt?: Date | string;
    updatedAt?: Date | string;

    constructor(quota: Partial<Quota>) {
        if (quota.id) this.id = quota.id;
        this.userId = quota.userId || null;
        this.guestId = quota.guestId || null;
        this.balance = quota.balance ?? 0;
        this.dailyRefill = quota.dailyRefill ?? 0;

        this.aiAnalysisAvailable = quota.aiAnalysisAvailable ?? false;
        this.showAllIngredients = quota.showAllIngredients ?? false;

        this.createdAt = quota.createdAt || undefined
        this.updatedAt = quota.updatedAt || undefined;
    }

    initAsGuest() {
        this.balance = USER_DAILY_REFILL; // Start Balance
        this.dailyRefill = GUEST_DAILY_REFILL;
        this.aiAnalysisAvailable = false;
        this.showAllIngredients = false;
        return this;
    }

    initAsUser() {
        this.balance = USER_DAILY_REFILL;
        this.dailyRefill = USER_DAILY_REFILL;
        this.aiAnalysisAvailable = false;
        this.showAllIngredients = true;
        return this;
    }

    initAsSubscriber() {
        this.balance = SUBSCRIBER_DAILY_REFILL;
        this.dailyRefill = SUBSCRIBER_DAILY_REFILL;
        this.aiAnalysisAvailable = true;
        this.showAllIngredients = true;
        return this;
    }

    // Check if user have enough quota to make an action.
    haveEnoughQuota(): boolean {
        return this.balance > 0;
    }

    // Use one scan (decrement balance)
    spendQuota() {
        if (!this.haveEnoughQuota()) {
            throw new ForbiddenException('Превышен лимит на создание сканов. Оформите подписку или попробуйте позже');
        }
        this.balance -= 1;

        return this;
    }

    // Refund one scan (increment balance)
    refundScan() {
        this.balance += 1;
        return this;
    }

    // Add balance
    addBalance(balance: number) {
        this.balance += balance;
        return this;
    }
}
