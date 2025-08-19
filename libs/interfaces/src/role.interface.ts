import { Permission } from "@app/interfaces/permissions.interface";
import { User } from "@app/interfaces/user.interface";

export enum Roles {
    ADMIN = 'ADMIN',
    USER  = 'USER',
}

export interface Role {
    id: number;
    name: Roles;

    permissions: Permission[]
    users?: User[];

    createdAt?: Date | string;
}