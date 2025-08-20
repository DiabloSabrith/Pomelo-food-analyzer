import { ScanService } from "@api-gateway/scan/scan.service";
import { AuthGuard, GetUser, HasPermissions } from "@app/auth";
import { HasRoles } from "@app/auth/has-roles.decorator";
import { PermissionsGuard } from "@app/auth/permissions.guard";
import { RolesGuard } from "@app/auth/roles.guard";
import { User } from "@app/interfaces";
import { Permissions } from "@app/interfaces/permissions.interface";
import { Roles } from "@app/interfaces/role.interface";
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
    permissionsTest(@GetUser() user: User) {
        return 'you have access to this route!';
    }

    @Get('/admin')
    @HasRoles(Roles.USER)
    @UseGuards(AuthGuard, RolesGuard)
    rolesTest(@GetUser() user: User) {
        return 'you have access to this route!';
    }
}
