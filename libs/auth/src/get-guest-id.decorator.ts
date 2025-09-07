import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export const GetGuestId = createParamDecorator(
    (data: unknown, ctx: ExecutionContext): string | undefined => {
        const request = ctx.switchToHttp().getRequest();
        const cookies = request.cookies;

        return cookies?.guest_id;
    },
);