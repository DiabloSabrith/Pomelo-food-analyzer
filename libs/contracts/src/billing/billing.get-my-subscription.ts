import { microserviceUrls } from '@app/config/microservice-urls';
import { Subscription } from '@app/interfaces';

export namespace BillingGetMySubscription {
  export const path = '/subscriptions/my';
  export const url = microserviceUrls.billing + path;

  export class Response {
    subscription: Subscription | null;
  }
}

