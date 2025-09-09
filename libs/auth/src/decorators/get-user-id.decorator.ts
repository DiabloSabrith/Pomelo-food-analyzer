import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export const GetUserId = createParamDecorator(
    (data: unknown, ctx: ExecutionContext): string | undefined => {
        const user = ctx.switchToHttp().getRequest().user;

        return user?.id;
    },
);
