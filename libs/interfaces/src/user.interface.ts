import { Account } from "@app/interfaces";
import { Role } from "@app/interfaces/role.interface";

export interface User {
    id: string;
    email: string;
    password?: string;

    accountId?: string;
    account: Account;

    roles: Role[];

    originGuestId: string;

    provider: string;
    providerId: string;
    tokenVersion: number;

    emailConfirmedAt?: Date | string;
    updatedAt?: Date | string;
    createdAt?: Date | string;
}

export type PublicUser = Pick<
    User,
    'id' |
    'account' |
    'emailConfirmedAt' |
    'updatedAt' |
    'createdAt'
> & {
    roles: string[]
}

export type FullUserProfile = PublicUser & {
    email: string
    permissions: string[];
}