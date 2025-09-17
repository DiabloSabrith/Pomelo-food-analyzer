import { composeMiddlewares, withTokenRefresh, type MiddlewareFactory } from "@/app/_/middlewares";

export const config = {
    matcher: [
        '/((?!api|_next/static|_next/image|.*\\..*).*)',
    ],
};

const middlewares = [
    withTokenRefresh,
];

export const middleware = composeMiddlewares(middlewares);
