import { AccountLogin } from "@app/contracts";
import { HttpService } from "@nestjs/axios";
import { Body, Controller, Post, Request } from '@nestjs/common';
import { firstValueFrom } from "rxjs";
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
    constructor(
        private readonly authService: AuthService,
        private readonly httpService: HttpService,
    ) {
    }

    // @Post('register')
    // async register(
    //     @Body() dto: AccountRegister.Request,
    //     @Req() request: Request,
    // ): Promise<AccountRegister.Response> {
    //     // Redirect request (with image form data)
    //     const response = await firstValueFrom(
    //         this.httpService.post<
    //             AccountRegister.Response,
    //             AccountRegister.Request
    //         >(
    //             AccountRegister.url,
    //             request,
    //             {
    //                 headers: request.headers as any,
    //                 responseType: 'json',
    //             },
    //         )
    //     );
    //
    //     return response.data;
    // }

    @Post('login')
    async login(
        @Body() dto: AccountLogin.Request,
        @Request() request,
    ): Promise<AccountLogin.Response> {
        const response = await firstValueFrom(
            this.httpService.post<AccountLogin.Response, AccountLogin.Request>(
                AccountLogin.url,
                dto,
                {
                    headers: {
                        'x-forwarded-for': request.ip,
                        'user-agent': request.headers['user-agent'],
                    },
                }
            )
        );

        return response.data;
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
    //
    // @Post('refresh')
    // async refresh(@Req() req): Promise<AccountRefresh.Response> {
    //
    // }
    //
    // @Post('logout')
    // async logout(@Req() req): Promise<AccountLogout.Response> {
    //
    // }
    //
    // @Post('logout-all')
    // async logoutAll(@Req() req): Promise<AccountLogoutAll.Response> {
    //
    // }
}
