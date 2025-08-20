import { HAS_ROLES_KEY } from "@app/auth/has-roles.decorator";
import { User } from "@app/interfaces";
import { Roles } from "@app/interfaces/role.interface";
import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';

@Injectable()
export class RolesGuard implements CanActivate {
    constructor(private reflector: Reflector) {}

    canActivate(context: ExecutionContext): boolean {
        // Get required permissions from @Permissions decorator
        const requiredRoles = this.reflector.getAllAndOverride<Roles[]>(
            HAS_ROLES_KEY,
            [
                context.getHandler(),
                context.getClass(),
            ]
        );

        // If no roles passed, access allowed
        if (!requiredRoles || requiredRoles.length === 0) {
            return true;
        }

        const request = context.switchToHttp().getRequest();
        const user = request.user as User;
        const userRoles = user.roles.map(role => role.name);
        
        if (!userRoles) return false;

        // Check if user has required roles
        return requiredRoles.every((permission) =>
            userRoles?.includes(permission)
        );
    }
}
