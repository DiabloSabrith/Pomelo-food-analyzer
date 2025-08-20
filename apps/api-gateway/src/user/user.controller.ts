import { ScanService } from "@api-gateway/scan/scan.service";
import { AuthGuard, GetUser, HasPermissions } from "@app/auth";
import { PermissionsGuard } from "@app/auth/permissions.guard";
import { User } from "@app/interfaces";
import { Permissions } from "@app/interfaces/permissions.interface";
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

    @Get('/protected')
    @HasPermissions(Permissions.ACCESS_AI_ANALYSIS)
    @UseGuards(AuthGuard, PermissionsGuard)
    getProfile(@GetUser() user: User) {
        return 'you have access to this route!';
    }
}
