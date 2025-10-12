import { ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Response } from 'express';

@Injectable()
export class JwtRefreshGuard extends AuthGuard('jwt-refresh') {
    handleRequest<TUser = any>(
        err: Error | null,
        user: TUser | false,
        info: Error | string | undefined,
        context: ExecutionContext,
    ): TUser {
        // If there's an error or no user, clear cookies before throwing
        if (err || !user) {
            const response = context.switchToHttp().getResponse<Response>();
            response.clearCookie('access_token');
            response.clearCookie('refresh_token');

            throw err || new UnauthorizedException();
        }

        return user;
    }
}
