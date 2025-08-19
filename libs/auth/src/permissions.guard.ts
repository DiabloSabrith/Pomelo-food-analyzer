import { HAS_PERMISSIONS_KEY } from "@app/auth/has-permissions.decorator";
import { User } from "@app/interfaces";
import { Permissions } from "@app/interfaces/permissions.interface";
import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';

@Injectable()
export class PermissionsGuard implements CanActivate {
    constructor(private reflector: Reflector) {}

    canActivate(context: ExecutionContext): boolean {
        // Get required permissions from @Permissions decorator
        const requiredPermissions = this.reflector.getAllAndOverride<Permissions[]>(
            HAS_PERMISSIONS_KEY,
            [
                context.getHandler(),
                context.getClass(),
            ]
        );
        console.log(requiredPermissions)

        // If no permissions passed, access allowed
        if (!requiredPermissions || requiredPermissions.length === 0) {
            return true;
        }

        const request = context.switchToHttp().getRequest();
        const user = request.user as User;
        console.log(user)
        if (!user.permissions) return false;

        // Check if user has required permissions
        return requiredPermissions.every((permission) =>
            user.permissions?.includes(permission)
        );
    }
}
