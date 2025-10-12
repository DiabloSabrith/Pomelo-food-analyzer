import { RequestMethod } from "@nestjs/common";

export const BILLING_PROXY = [
    { path: '/subscriptions', method: RequestMethod.ALL },
    { path: '/subscriptions/*', method: RequestMethod.ALL },
];