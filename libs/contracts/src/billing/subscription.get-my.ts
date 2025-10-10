import { microserviceUrls } from '@app/config/microservice-urls';
import { Subscription } from '@app/interfaces';

export namespace SubscriptionGetMy {
  export const path = '/subscriptions/my';
  export const url = microserviceUrls.billing + path;

  export class Response {
    subscription: Subscription;
  }
}
