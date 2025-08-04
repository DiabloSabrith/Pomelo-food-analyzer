import { AccountLogin, AccountRegister } from "@app/contracts";
import { HttpService } from "@nestjs/axios";
import { Body, Controller, Get, Post, Req, Res } from '@nestjs/common';
import { Request, Response } from "express";
import { AuthService } from './auth.service';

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

    @Post('login')
    async login(
        @Body() dto: AccountLogin.Request,
        @Req() req: Request,
        @Res({ passthrough: true }) res: Response,
    ) {
        return this.authService.login(
            dto,
            req,
            res,
        )
    }

    // @Get('google')
    // async googleAuth() {
    //
    // }
    //
    // @Get('google/callback')
    // async googleAuthRedirect(@Req() req) {
    //
    // }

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
