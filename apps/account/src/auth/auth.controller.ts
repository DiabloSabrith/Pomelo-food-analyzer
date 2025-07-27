import { JwtAuthGuard } from "@account/auth/guards/jwt-auth.guard";
import { LocalAuthGuard } from "@account/auth/guards/local-auth.guard";
import { AccountLogin, AccountRegister, AccountSocialLogin } from "@app/contracts";
import { AccountValidateToken } from "@app/contracts/account/account.validate-token";
import { User } from "@app/interfaces";
import { Body, Controller, Get, Param, Post, Request, UnauthorizedException, UseGuards } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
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
    ): Promise<AccountRegister.Response> {
        return this.authService.register(dto);
    }

    @Post('login')
    @UseGuards(LocalAuthGuard)
    async login(
        @Request() req: {user: User}
    ): Promise<AccountLogin.Response> {
        return this.authService.login(req.user);
    }

    // Social login (универсальный endpoint)
    @Post('social-login')
    async socialLogin(
        @Param('provider') provider: string,
        @Body() dto: AccountSocialLogin.Request,
    ): Promise<AccountSocialLogin.Response> {
        // let emailFromProvider: string | undefined = dto.email;
        //
        // if (provider === 'google') {
        //     emailFromProvider = await this.validateGoogleToken(dto.token);
        //     if (!emailFromProvider) throw new UnauthorizedException('Invalid Google token');
        // }
        //
        // const user = await this.authService.socialLogin(provider, emailFromProvider!, dto.token);
        return { access_token: '' };
    }

    @Post('validate-token')
    async validateToken(
        @Body() dto: AccountValidateToken.Request
    ): Promise<AccountValidateToken.Response> {
        const user = await this.authService.validateToken(dto.access_token);
        if (!user) throw new UnauthorizedException();
        return { user };
    }

    @Get('profile')
    @UseGuards(JwtAuthGuard)
    getProfile(@Request() req) {
        return req.user;
    }
}