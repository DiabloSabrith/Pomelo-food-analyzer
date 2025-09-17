import { microserviceUrls } from "@app/config";

export const AUTH_PROXY = [
    { path: '/auth/validate', target: microserviceUrls.account },
    { path: '/auth/register', target: microserviceUrls.account },
    { path: '/auth/login', target: microserviceUrls.account },
    { path: '/auth/google', target: microserviceUrls.account },
    { path: '/auth/google/callback', target: microserviceUrls.account },
    { path: '/auth/guest', target: microserviceUrls.account },
    { path: '/auth/refresh', target: microserviceUrls.account },
    { path: '/auth/logout', target: microserviceUrls.account },
    { path: '/auth/send-email-confirmation', target: microserviceUrls.account },
    { path: '/auth/confirm', target: microserviceUrls.account },
    { path: '/auth/send-reset-password', target: microserviceUrls.account },
    { path: '/auth/reset-password', target: microserviceUrls.account },

    { path: '/users/me', target: microserviceUrls.account },
];