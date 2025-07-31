export interface User {
    id: string;
    email: string;
    password?: string;

    accountId?: string;

    provider?: string;
    providerId?: string | null;

    updatedAt?: Date | string;
    createdAt?: Date | string;
}