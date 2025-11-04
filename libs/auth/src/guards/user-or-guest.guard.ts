import { AccountValidate } from "@app/contracts";
import { HttpService } from "@nestjs/axios";
import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { firstValueFrom } from "rxjs";

/**
 * Guard that allows either authenticated users or guests.
 *
 * Logic:
 * - If access_token exists: validates it and attaches user to request
 * - If no access_token but refresh_token exists: throws 401
 * - If no tokens but guest_id exists: allows request to proceed
 * - If nothing exists: throws 401
 */
@Injectable()
export class UserOrGuestGuard implements CanActivate {
    constructor(private readonly httpService: HttpService) {}

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const req = context.switchToHttp().getRequest();

        const accessToken =
            req.cookies?.['access_token'] ||
            req.headers['authorization']?.split(' ')[1];
        const refreshToken = req.cookies?.['refresh_token'];
        const guestId = req.cookies?.['guest_id'];

        // If access_token exists, validate it and attach user
        if (accessToken) {
            const { data } = await firstValueFrom(
                this.httpService.post<
                    AccountValidate.Response,
                    AccountValidate.Request
                >(
                    AccountValidate.url,
                    {},
                    { headers: { authorization: `Bearer ${accessToken}` } }
                )
            );

            req.user = data.user;
            req.guestId = undefined;
            return true;
        }

        // If no access_token but refresh_token exists, return 401
        if (!accessToken && refreshToken) {
            throw new UnauthorizedException('Access token expired, please refresh');
        }

        // If no tokens but guest_id exists, allow request
        if (!accessToken && !refreshToken && guestId) {
            req.user = undefined;
            req.guestId = guestId;
            return true;
        }

        // If nothing exists, throw 401
        throw new UnauthorizedException('Пройдите процесс аутентификации. Передайте в cookie guest_id или access_token');
    }
}

