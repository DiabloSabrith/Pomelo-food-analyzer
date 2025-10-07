import { microserviceUrls } from "@app/config";
import { RequestMethod } from "@nestjs/common";

export const ACCOUNT_PROXY = [
    { path: '/auth/validate', method: RequestMethod.ALL },
    { path: '/auth/register', method: RequestMethod.ALL },
    { path: '/auth/login', method: RequestMethod.ALL },
    { path: '/auth/google', method: RequestMethod.ALL },
    { path: '/auth/google/callback', method: RequestMethod.ALL },
    { path: '/auth/guest', method: RequestMethod.ALL },
    { path: '/auth/refresh', method: RequestMethod.ALL },
    { path: '/auth/logout', method: RequestMethod.ALL },
    { path: '/auth/send-email-confirmation', method: RequestMethod.ALL },
    { path: '/auth/confirm', method: RequestMethod.ALL },
    { path: '/auth/send-reset-password', method: RequestMethod.ALL },
    { path: '/auth/reset-password', method: RequestMethod.ALL },

    { path: '/users/me', method: RequestMethod.ALL },
];