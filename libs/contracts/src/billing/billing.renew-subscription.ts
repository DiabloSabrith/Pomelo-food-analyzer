import { microserviceUrls } from '@app/config/microservice-urls';
import { Subscription } from '@app/interfaces';

export namespace BillingRenewSubscription {
  export const path = '/subscriptions/renew';
  export const url = microserviceUrls.billing + path;

  export class Response {
    subscription: Subscription;
  }
}

