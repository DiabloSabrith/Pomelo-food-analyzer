import { NextMiddleware, NextResponse } from "next/server";

export type MiddlewareFactory = (next: NextMiddleware) => NextMiddleware;

/**
 * Chain middlewares
 */
export function composeMiddlewares(
    functions: MiddlewareFactory[] = [],
    index = 0
): NextMiddleware {
    const current = functions[index];
    if (current) {
        const next = composeMiddlewares(functions, index + 1);
        return current(next);
    }

    // Base middleware, that will be called at the end of the chain
    return () => NextResponse.next();
}