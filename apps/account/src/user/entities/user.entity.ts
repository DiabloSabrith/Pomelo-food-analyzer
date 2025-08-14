import { AccountEntity } from "@account/user/entities/account.entity";
import { PublicUser, User } from '@app/interfaces'
import { compare, genSalt, hash } from 'bcryptjs';

export class UserEntity implements User {
    id: string;
    email: string;

    provider: string;
    providerId: string;
    tokenVersion: number;

    accountId?: string;
    account: AccountEntity;

    emailConfirmedAt?: Date | string;
    createdAt?: Date | string;
    updatedAt?: Date | string;

    password?: string;

    // List of events that should be dispatched when entity changes.
    // events: IDomainEvent[] = [];

    constructor(user: Partial<User>) {
        if (user.id) this.id = user.id;
        this.email = user.email ?? '';
        this.password = user.password ?? '';
        this.tokenVersion = user.tokenVersion ?? 0;

        this.provider = user.provider ?? '';
        this.providerId = user.providerId ?? '';

        this.accountId = user.accountId || undefined;
        this.account = new AccountEntity(user.account ?? {});

        this.emailConfirmedAt = user.emailConfirmedAt || undefined;
        this.createdAt = user.createdAt || undefined
        this.updatedAt = user.updatedAt || undefined;
    }

    /**
     * Generate and set password hash.
     * @param password
     */
    public async setPassword(password: string): Promise<this> {
        const salt = await genSalt(10);
        this.password = await hash(password, salt);
        return this;
    }

    /**
     * Return true if the passed password is correct.
     * @param password
     */
    public async validatePassword(password: string): Promise<boolean> {
        if (!this.password) return false;
        return compare(password, this.password);
    }

    public setProvider(provider: string, providerId: string) {
        this.provider = provider;
        this.providerId = providerId;
        return this;
    }

    /**
     * Increment tokenVersion to revoke all jwt tokens.
     */
    public incrementTokenVersion(): this {
        this.tokenVersion++;
        return this;
    }

    /**
     * Return public profile object of the user info.
     */
    public getPublicProfile(): PublicUser {
        const {password, providerId, tokenVersion, ...user} = this;

        return user;
    }
}