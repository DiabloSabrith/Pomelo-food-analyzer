export namespace BillingSubscriptionPurchased {
    export const topic = 'billing.subscription-purchased.event';

    export class Payload {
        userId: string;
        subscriptionId: string;
        expiresAt: Date;
    }
}

