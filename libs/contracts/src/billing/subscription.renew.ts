import { microserviceUrls } from '@app/config/microservice-urls';
import { Subscription } from '@app/interfaces';

export namespace SubscriptionRenew {
  export const path = '/subscriptions/renew';
  export const url = microserviceUrls.billing + path;

  export class Response {
    subscription: Subscription;
  }
}
