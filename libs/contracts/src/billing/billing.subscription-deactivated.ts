export namespace BillingSubscriptionDeactivated {
  export const topic = 'billing.subscription-deactivated.event';

  export class Payload {
    userId: string;
    subscriptionId: string;
    deactivatedAt: Date;
  }
}

