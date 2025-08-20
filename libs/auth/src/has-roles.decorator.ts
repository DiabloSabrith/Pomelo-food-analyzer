import { Roles } from "@app/interfaces/role.interface";
import { SetMetadata } from '@nestjs/common';

export const HAS_ROLES_KEY = 'has_permissions';
export const HasRoles = (...roles: Roles[]) => SetMetadata(HAS_ROLES_KEY, roles);
