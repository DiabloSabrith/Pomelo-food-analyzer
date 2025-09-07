import { JwtAuthGuard } from "@account/auth/guards/jwt-auth.guard";
import { UserEntity } from "@account/user/entities/user.entity";
import { GetUser } from "@app/auth";
import { PermissionsGuard } from "@app/auth/permissions.guard";
import { AccountCurrentUser } from "@app/contracts";
import { User } from "@app/interfaces";
import { Controller, Get, UseGuards } from '@nestjs/common';
import { UserService } from './user.service';

@Controller('users')
@UseGuards(JwtAuthGuard, PermissionsGuard)
export class UserController {
    constructor(private readonly userService: UserService) {}

    @Get('me')
    @UseGuards(JwtAuthGuard)
    async getProfile(@GetUser() user: User): Promise<AccountCurrentUser.Response> {
        return {
            fullUserProfile: new UserEntity(user).getFullProfile()
        };
    }
}
 