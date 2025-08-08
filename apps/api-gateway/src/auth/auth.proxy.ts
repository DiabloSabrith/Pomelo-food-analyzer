import {
    AccountGoogleAuth,
    AccountGoogleCallback,
    AccountLogin,
    AccountLogout,
    AccountRefresh,
    AccountRegister
} from "@app/contracts";

export const AUTH_PROXY = [
    { path: '/auth/register', target: AccountRegister.url },
    { path: '/auth/login', target: AccountLogin.url },
    { path: '/auth/google', target: AccountGoogleAuth.url },
    { path: '/auth/google/callback', target: AccountGoogleCallback.url },
    { path: '/auth/refresh', target: AccountRefresh.url },
    { path: '/auth/logout', target: AccountLogout.url },

    { path: '/users/me', target: 'http://account:3010/users/me' },
];