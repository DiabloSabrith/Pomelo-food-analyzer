import { GoogleAuthGuard } from "@account/auth/guards/google-auth.guard";
import { JwtAuthGuard } from "@account/auth/guards/jwt-auth.guard";
import { JwtRefreshGuard } from "@account/auth/guards/jwt-refresh.guard";
import { LocalAuthGuard } from "@account/auth/guards/local-auth.guard";
import { getDeviceInfo } from "@account/auth/helpers/get-device-info";
import { AccountLogin, AccountLogout, AccountLogoutAll, AccountRefresh, AccountRegister } from "@app/contracts";
import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Request } from "express";
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
    constructor(
        private readonly authService: AuthService,
        private readonly configService: ConfigService,
    ) {
    }

    @Post('register')
    async register(
        @Body() dto: AccountRegister.Request,
        @Req() req: Request,
    ): Promise<AccountRegister.Response> {
        return this.authService.register({
            ...dto,
            ...getDeviceInfo(req),
        });
    }

    @Get('test')
    async test() {
        return 'hurray';
    }

    @Post('login')
    @UseGuards(LocalAuthGuard)
    async login(
        @Req() req,
    ): Promise<AccountLogin.Response> {
        return req.user;
        return this.authService.login({
            user: req.user,
            ...getDeviceInfo(req),
        });
    }

    @Get('google')
    @UseGuards(GoogleAuthGuard)
    async googleAuth() {
        // Passport will redirect user to google oauth page.
    }

    @Get('google/callback')
    @UseGuards(GoogleAuthGuard)
    async googleAuthRedirect(@Req() req) {
        return this.authService.login({
            user: req.user,
            ...getDeviceInfo(req),
        });
    }

    @Post('refresh')
    @UseGuards(JwtRefreshGuard)
    async refresh(@Req() req): Promise<AccountRefresh.Response> {
        return this.authService.refresh({
            user: req.user,
            oldToken: req.user.refreshToken,
            ...getDeviceInfo(req)
        });
    }

    @UseGuards(JwtAuthGuard)
    @Post('logout')
    async logout(@Req() req): Promise<AccountLogout.Response> {
        const authHeader = req.headers['authorization']?.replace('Bearer ', '');
        await this.authService.logout(authHeader);
        return { success: true };
    }

    @UseGuards(JwtAuthGuard)
    @Post('logout-all')
    async logoutAll(@Req() req): Promise<AccountLogoutAll.Response> {
        await this.authService.logoutAll(req.user.id);
        return { success: true };
    }
}