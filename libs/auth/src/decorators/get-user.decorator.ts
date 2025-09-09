import { createParamDecorator, ExecutionContext } from "@nestjs/common";

/**
 * Get user or its field from request object.
 */
export const GetUser = createParamDecorator(
    (key: string | undefined, ctx: ExecutionContext) => {
        const user = ctx.switchToHttp().getRequest().user;

        if (!user) throw new Error(`User not found`)
        if (key && !(key in user)) throw new Error(`Field ${key} not found in user`)

        return key ? user[key] : user;
    },
);