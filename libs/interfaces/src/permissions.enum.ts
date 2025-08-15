export enum Permission {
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