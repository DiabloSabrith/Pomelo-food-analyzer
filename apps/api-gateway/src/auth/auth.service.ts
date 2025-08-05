import { HttpService } from "@nestjs/axios";
import { Injectable } from '@nestjs/common';
import { Response } from "express";

@Injectable()
export class AuthService {

    constructor(
        private readonly httpService: HttpService,
    ) {
    }

    private setAuthCookies(data: {
        access_token: string;
        access_token_expires_in: number;
        refresh_token: string;
        refresh_token_expires_in: number;
    }, res: Response) {
        res.cookie('access_token', data.access_token, {
            httpOnly: true,
            secure: true,
            sameSite: 'lax',
            expires: new Date(data.access_token_expires_in)
        });

        res.cookie('refresh_token', data.refresh_token, {
            httpOnly: true,
            secure: true,
            sameSite: 'lax',
            expires: new Date(data.refresh_token_expires_in)
        });
    }

    // async register(
    //     dto: AccountRegister.Request,
    //     req: Request,
    //     res: Response,
    // ) {
    //     const {data} = await firstValueFrom(
    //         this.httpService.post<
    //             AccountRegister.Response,
    //             AccountRegister.Request
    //         >(
    //             AccountRegister.url,
    //             dto,
    //             {
    //                 headers: {
    //                     'x-forwarded-for': req.ip,
    //                     'user-agent': req.headers['user-agent'],
    //                 },
    //             }
    //         )
    //     );
    //
    //     this.setAuthCookies(data, res);
    //
    //     return {
    //         success: true,
    //     }
    // }

    // async login(
    //     dto: AccountLogin.Request,
    //     req: Request,
    //     res: Response,
    // ) {
    //     const {data} = await firstValueFrom(
    //         this.httpService.post<AccountLogin.Response, AccountLogin.Request>(
    //             AccountLogin.url,
    //             dto,
    //             {
    //                 headers: {
    //                     'x-forwarded-for': req.ip,
    //                     'user-agent': req.headers['user-agent'],
    //                 },
    //             }
    //         )
    //     );
    //
    //     this.setAuthCookies(data, res);
    //
    //     return {
    //         success: true,
    //     }
    // }
    //
    // async refresh(
    //     req: Request,
    //     res: Response,
    // ) {
    //     const {data} = await firstValueFrom(
    //         this.httpService.post<AccountRefresh.Response, AccountRefresh.Request>(
    //             AccountRefresh.url,
    //             {},
    //             {
    //                 headers: {
    //                     'x-forwarded-for': req.ip,
    //                     'user-agent': req.headers['user-agent'],
    //                     'Authorization': `Bearer ${req.cookies.refresh_token}`
    //                 },
    //             }
    //         )
    //     );
    //
    //     this.setAuthCookies(data, res);
    //
    //     return {
    //         success: true,
    //     }
    // }

    async logout(res: Response) {
        res.clearCookie('access_token');
        res.clearCookie('refresh_token');

        return {
            success: true,
        }
    }
}
