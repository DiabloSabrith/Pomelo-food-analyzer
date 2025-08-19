import { Role } from "@app/interfaces/role.interface";

export enum Permissions {
    // --- Dashboard ---
    VIEW_ADMIN_DASHBOARD = 'dashboard.view',

    // --- Users ---
    VIEW_USERS   = 'users.view',
    EDIT_USERS   = 'users.edit',
    CREATE_USERS = 'users.create',
    DELETE_USERS = 'users.delete',

    // --- Roles & Permissions ---
    MANAGE_ROLES = 'roles.manage',

    ACCESS_AI_ANALYSIS = 'ai-analysis.access',
}

export interface Permission {
    id: number;
    name: Permissions;

    roles?: Role[];

    createdAt?: Date | string;
}