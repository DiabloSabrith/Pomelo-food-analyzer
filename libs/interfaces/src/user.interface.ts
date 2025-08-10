import { Account } from "@app/interfaces";

export interface User {
    id: string;
    email: string;
    password?: string;

    accountId?: string;
    account: Account;

    provider: string;
    providerId: string;
    tokenVersion: number;

    emailConfirmedAt?: Date | string;
    updatedAt?: Date | string;
    createdAt?: Date | string;
}

export type PublicUser = Omit<User, 'password' | 'providerId' | 'tokenVersion'>