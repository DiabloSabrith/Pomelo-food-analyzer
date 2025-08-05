export const AUTH_PROXY = [
    { path: '/auth/register', target: 'http://account:3010/auth/register' },
    { path: '/auth/login', target: 'http://account:3010/auth/login' },
    { path: '/auth/google', target: 'http://account:3010/auth/google' },
    { path: '/auth/google/callback', target: 'http://account:3010/auth/google/callback' },
    { path: '/auth/refresh', target: 'http://account:3010/auth/refresh' },
    { path: '/auth/logout', target: 'http://account:3010/auth/logout' },

    { path: '/users/me', target: 'http://account:3010/users/me' },
    // { path: '/auth/login', target: 'http://account:3010/auth/login' },
    // { path: '/auth/login', target: 'http://account:3010/auth/login' },
    // { path: '/auth/google', target: 'http://account:3010' },
    // { path: '/auth/google/callback', target: 'http://account:3010' },
];