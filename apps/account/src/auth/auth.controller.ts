import { AccountLogin, AccountRegister, AccountSocialLogin } from "@app/contracts";
import { AccountValidateToken } from "@app/contracts/account/account.validate-token";
import { Body, Controller, Param, Post, UnauthorizedException, UseGuards } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AuthGuard } from "@nestjs/passport";
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
    constructor(
        private readonly authService: AuthService,
        private readonly configService: ConfigService,
    ) {
    }

    @Post(AccountRegister.url)
    async register(
        @Body() dto: AccountRegister.Request,
    ): Promise<AccountRegister.Response> {
        return this.authService.register(dto);
    }

    @Post(AccountLogin.url)
    @UseGuards(AuthGuard('local'))
    async login(
        @Body() dto: AccountLogin.Request
    ): Promise<AccountLogin.Response> {
        return this.authService.login(dto);
    }

    // Social login (универсальный endpoint)
    @Post(AccountSocialLogin.url)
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

    @Post(AccountValidateToken.url)
    async validateToken(
        @Body() dto: AccountValidateToken.Request
    ): Promise<AccountValidateToken.Response> {
        const user = await this.authService.validateToken(dto.access_token);
        if (!user) throw new UnauthorizedException();
        return { user };
    }
}