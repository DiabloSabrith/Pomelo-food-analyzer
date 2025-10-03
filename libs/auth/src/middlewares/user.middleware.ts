import { AccountValidate } from '@app/contracts';
import { HttpService } from '@nestjs/axios';
import { Injectable, NestMiddleware } from '@nestjs/common';
import { NextFunction, Request, Response } from 'express';
import { firstValueFrom } from 'rxjs';

/**
 * If user is auth, then
 * add req.user object with user data
 * else req.user = undefined.
 *
 * Don't use it globally to prevent excess requests to Account microservice.
 */
@Injectable()
export class UserMiddleware implements NestMiddleware {
    constructor(private readonly httpService: HttpService) {}

    async use(req: Request, res: Response, next: NextFunction) {
        const token =
                  req.cookies?.['access_token'] ||
                  req.headers['authorization']?.split(' ')[1];

        if (token) {
            // console.time('UserMiddleware');
            try {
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
            } catch (error) {
                req.user = undefined;
            }
            // console.timeEnd('UserMiddleware');
        } else {
            req.user = undefined;
        }

        next();
    }
}
