import { Permissions } from '@app/interfaces/permissions.interface';
import { SetMetadata } from '@nestjs/common';

export const HAS_PERMISSIONS_KEY = 'has_permissions';
export const HasPermissions = (...permissions: Permissions[]) => SetMetadata(HAS_PERMISSIONS_KEY, permissions);
