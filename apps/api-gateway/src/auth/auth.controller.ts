import { AccountRegister } from "@app/contracts";
import { HttpService } from "@nestjs/axios";
import { Body, Controller, Get, Post, Req, Res } from '@nestjs/common';
import { Request, Response } from "express";
import { createProxyMiddleware } from "http-proxy-middleware";
import { AuthService } from './auth.service';

const proxy = createProxyMiddleware({
    target: 'http://account:3010',
    ignorePath: true,
    changeOrigin: true,
});

@Controller('auth')
export class AuthController {
    constructor(
        private readonly authService: AuthService,
        private readonly httpService: HttpService,
    ) {
    }

    @Post('register')
    async register(
        @Body() dto: AccountRegister.Request,
        @Req() req: Request,
        @Res({ passthrough: true }) res: Response,
    ) {
        return this.authService.register(
            dto,
            req,
            res,
        )
    }

    @Get('refresh')
    async refresh(
        @Req() req: Request,
        @Res({ passthrough: true }) res: Response,
    ) {
        return this.authService.refresh(
            req,
            res,
        )
    }

    @Get('logout')
    async logout(@Res({ passthrough: true }) res: Response,
    ) {
        return this.authService.logout(res)
    }

    // @Post('logout-all')
    // async logoutAll(@Req() req): Promise<AccountLogoutAll.Response> {
    //
    // }
}
