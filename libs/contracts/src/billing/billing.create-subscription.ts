import { microserviceUrls } from '@app/config/microservice-urls';
import { Subscription } from '@app/interfaces';

export namespace BillingCreateSubscription {
  export const path = '/subscriptions';
  export const url = microserviceUrls.billing + path;

  export class Request {
    // Future: plan id or payment info
  }

  export class Response {
    subscription: Subscription;
  }
}

