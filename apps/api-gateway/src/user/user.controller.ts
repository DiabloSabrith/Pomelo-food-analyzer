import { ScanService } from "@api-gateway/scan/scan.service";
import { AuthGuard, GetUser } from "@app/auth";
import { User } from "@app/interfaces";
import { Controller, Get, Param, UseGuards } from '@nestjs/common';

@Controller('users')
export class UserController {
    constructor(
        private readonly scanService: ScanService
    ) {
    }

    @Get("/:userId/scans")
    getScansByUserId(@Param('userId') userId: string) {
        return this.scanService.getScansByUserId(userId);
    }

    @Get('/me/profile')
    @UseGuards(AuthGuard)
    getProfile(@GetUser() user: User) {
        return { user };
    }
}
