import { JwtAuthGuard } from "@account/auth/guards/jwt-auth.guard";
import { GetUser } from "@account/decorators/get-user.decorator";
import { User } from "@app/interfaces";
import { Controller, Get, UseGuards } from '@nestjs/common';
import { UserService } from './user.service';

@Controller('users')
export class UserController {
    constructor(private readonly userService: UserService) {}

    @Get('me')
    @UseGuards(JwtAuthGuard)
    getProfile(@GetUser() user: User) {
        return user;
    }
}
 