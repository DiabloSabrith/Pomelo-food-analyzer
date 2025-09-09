import { AccountValidate } from "@app/contracts";
import { HttpService } from "@nestjs/axios";
import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { firstValueFrom } from "rxjs";

/**
 * Send request to Account microservice to validate token
 * and check if user is authenticated.
 */
@Injectable()
export class AuthGuard implements CanActivate {
    constructor(private readonly httpService: HttpService) {
    }

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const req = context.switchToHttp().getRequest();

        const token =
                  req.cookies?.['access_token'] ||
                  req.headers['authorization']?.split(' ')[1];

        if (!token) throw new UnauthorizedException('No token provided');

        // Send request to Account microservice to validate token
        const { data } = await firstValueFrom(
            this.httpService.post<
                AccountValidate.Response,
                AccountValidate.Request
            >(
                AccountValidate.url,
                {},
                { headers: { authorization: `Bearer ${token}` } }
            )
        );

        req.user = data.user;
        return true;
    }
}