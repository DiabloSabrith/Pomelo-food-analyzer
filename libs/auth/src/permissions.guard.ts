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

        // If no permissions passed, access allowed
        if (!requiredPermissions || requiredPermissions.length === 0) {
            return true;
        }

        const request = context.switchToHttp().getRequest();
        const user = request.user as User;
        const userPermissions = [
            ...new Set(
                user.roles.flatMap((role) =>
                    role.permissions.map((perm) => perm.name),
                ),
            ),
        ];
        
        if (!userPermissions) return false;

        // Check if user has required permissions
        return requiredPermissions.every((permission) =>
            userPermissions?.includes(permission)
        );
    }
}
