import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export const GetGuestId = createParamDecorator(
    (data: unknown, ctx: ExecutionContext): string | undefined => {
        const request = ctx.switchToHttp().getRequest();

        // First check if guestId was attached by guard
        if (request.guestId !== undefined) {
            return request.guestId;
        }

        // Fallback to reading from cookies
        return request.cookies?.guest_id;
    },
);