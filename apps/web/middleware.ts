import { composeMiddlewares, withTokenRefresh, type MiddlewareFactory } from "@/app/_/middlewares";

export const config = {
    // matcher: ["/((?!_next|api|static|favicon.ico).*)"], // защищаем всё, кроме API, статики и favicon
    matcher: ["/profile"],
};

const middlewares: MiddlewareFactory[] = [
    withTokenRefresh,
];

export const middleware = composeMiddlewares(middlewares);
