import { microserviceUrls } from '@app/config/microservice-urls';
import { Subscription } from '@app/interfaces';

export namespace SubscriptionCreate {
  export const path = '/subscriptions';
  export const url = microserviceUrls.billing + path;

  export class Request {
    // future: plan id or payment info
    // @IsOptional()
    // @IsString()
    // planId?: string;
  }

  export class Response {
    subscription: Subscription;
  }
}
