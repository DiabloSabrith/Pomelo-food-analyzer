import { GoogleAuthGuard } from "@account/auth/guards/google-auth.guard";
import { JwtAuthGuard } from "@account/auth/guards/jwt-auth.guard";
import { JwtRefreshGuard } from "@account/auth/guards/jwt-refresh.guard";
import { LocalAuthGuard } from "@account/auth/guards/local-auth.guard";
import { getDeviceInfo } from "@account/auth/helpers/get-device-info";
import { AuthGuard, GetGuestId, GetUser } from "@app/auth";
import {
    AccountAuthGuest,
    AccountLogin,
    AccountLogout,
    AccountRefresh,
    AccountRegister,
    AccountResetPassword,
    AccountSendResetPassword
} from "@app/contracts";
import { AccountConfirm } from "@app/contracts/account/account.confirm";
import { AccountSendEmailConfirmation } from "@app/contracts/account/account.send-email-confirmation";
import { AccountValidate } from "@app/contracts/account/account.validate";
import { User } from "@app/interfaces";
import {
    Body,
    Controller,
    Get,
    Post,
    Query,
    Req,
    Res,
    UnauthorizedException,
    UseGuards,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Request, Response } from "express";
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
        @Res({passthrough: true}) res: Response,
        @GetGuestId() guestId?: string,
    ): Promise<AccountRegister.Response> {
        return this.authService.register({
            ...dto,
            guestId,
            ...getDeviceInfo(req),
        }, res);
    }

    @Post('login')
    @UseGuards(LocalAuthGuard)
    async login(
        @Req() req,
        @Res({passthrough: true}) res: Response,
    ): Promise<AccountLogin.Response> {
        return this.authService.login({
            user: req.user,
            ...getDeviceInfo(req),
        }, res);
    }

    @Get('google')
    @UseGuards(GoogleAuthGuard)
    async googleAuth() {
        // Passport will redirect user to google oauth page.
    }

    @Get('google/callback')
    @UseGuards(GoogleAuthGuard)
    async googleAuthRedirect(
        @Req() req,
        @Res({passthrough: true}) res: Response,
    ) {
        const result = await this.authService.login({
            user: req.user,
            ...getDeviceInfo(req),
        }, res);

        if (!result.success) throw new UnauthorizedException('Не удалось войти с помощью Google. Повторите попытку позже');

        // Redirect to application
        return res.redirect(
            req.user.state.redirectUrl || // Url, where user intended to go
            this.configService.getOrThrow('WEB_URL') // Default url
        );
    }

    @Post('guest')
    async loginAsGuest(
        @Body() dto: AccountAuthGuest.Request,
        @Req() req: Request,
        @Res({passthrough: true}) res: Response,
        @GetGuestId() guestId?: string,
    ): Promise<AccountAuthGuest.Response> {
        // There's already guest id
        if (guestId) return {
            guestId,
            success: true
        }

        // Create new guest session
        return this.authService.loginAsGuest({
            ...dto,
            ...getDeviceInfo(req),
        }, res);
    }

    @Post('refresh')
    @UseGuards(JwtRefreshGuard)
    async refresh(
        @Req() req,
        @Res({passthrough: true}) res: Response,
    ): Promise<AccountRefresh.Response> {
        return this.authService.refresh({
            user: req.user,
            oldToken: req.user.refreshToken,
            ...getDeviceInfo(req)
        }, res);
    }

    @Get('send-email-confirmation')
    @UseGuards(AuthGuard)
    async sendEmailConfirmation(@GetUser() user: User): Promise<AccountSendEmailConfirmation.Response> {
       return this.authService.sendEmailConfirmation(user);
    }

    @Get('confirm')
    async confirmEmail(@Query('token') token: string): Promise<AccountConfirm.Response> {
        return {
            message: await this.authService.confirmEmail(token)
        };
    }

    @UseGuards(JwtAuthGuard)
    @Get('logout')
    async logout(@Res({passthrough: true}) res: Response): Promise<AccountLogout.Response> {
        return this.authService.logout(res);
    }

    @Post('send-reset-password')
    async sendResetPassword(
        @Body() dto: AccountSendResetPassword.Request,
    ): Promise<AccountSendResetPassword.Response> {
        return this.authService.sendResetPassword(dto.email);
    }

    @Post('reset-password')
    async resetPassword(
        @Body() dto: AccountResetPassword.Request,
    ): Promise<AccountResetPassword.Response> {
        return {
            message: await this.authService.resetPassword(dto.token, dto.password)
        };
    }

    // @UseGuards(JwtAuthGuard)
    // @Post('logout-all')
    // async logoutAll(@Req() req): Promise<AccountLogoutAll.Response> {
    //     await this.authService.logoutAll(req.user.id);
    //     return { success: true };
    // }

    /**
     * Public endpoint that used to check if user is authorized from another microservice.
     * @param user
     */
    @UseGuards(JwtAuthGuard)
    @Post('validate')
    async validate (@GetUser() user: User): Promise<AccountValidate.Response> {
        return { user };
    }
}