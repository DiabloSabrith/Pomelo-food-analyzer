import { Account } from "@app/interfaces";

export class AccountEntity implements Account {
    id: string;
    userId?: string;
    avatar: string;
    name: string;
    bannedIngredients: string[];
    updatedAt?: string | Date | undefined;
    createdAt?: string | Date | undefined;

    constructor(account: Partial<Account>) {
        if (account.id) this.id = account.id;
        this.userId = account.userId;
        this.avatar = account.avatar ?? '';
        this.name = account.name ?? '';
        this.bannedIngredients = account.bannedIngredients ?? [];

        this.createdAt = account.createdAt || undefined
        this.updatedAt = account.updatedAt || undefined;
    }
}