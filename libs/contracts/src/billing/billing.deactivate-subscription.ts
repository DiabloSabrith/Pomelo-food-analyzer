import { microserviceUrls } from '@app/config/microservice-urls';
import { Subscription } from '@app/interfaces';

export namespace BillingDeactivateSubscription {
  export const path = '/subscriptions/deactivate';
  export const url = microserviceUrls.billing + path;

  export class Response {
    subscription: Subscription;
  }
}

