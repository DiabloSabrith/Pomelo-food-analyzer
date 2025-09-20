import { composeMiddlewares, withTokenRefresh, type MiddlewareFactory, withUrl } from "@/app/_/middlewares";

export const config = {
    matcher: [
        '/((?!api|_next/static|_next/image|.*\\..*).*)',
    ],
};

const middlewares = [
    withUrl,
    withTokenRefresh,
];

export const middleware = composeMiddlewares(middlewares);
