import { AuthGuard, GetUser } from "@app/auth";
import { User } from "@app/interfaces";
import { Controller, Get, UseGuards } from '@nestjs/common';

@Controller('auth')
export class AuthController {
    constructor() {}

    @Get('/me/profile')
    @UseGuards(AuthGuard)
    getProfile(@GetUser() user: User) {
        return { user };
    }
}
