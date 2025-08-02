import { User } from '@app/interfaces'
import { compare, genSalt, hash } from 'bcryptjs';

export class UserEntity implements User {
    id: string;
    email: string;
    password?: string;
    provider: string;
    providerId: string;
    accountId?: string;

    createdAt?: Date | string;
    updatedAt?: Date | string;

    // List of events that should be dispatched when entity changes.
    // events: IDomainEvent[] = [];

    constructor(user: Partial<User>) {
        if (user.id) this.id = user.id;
        this.email = user.email ?? '';
        this.password = user.password ?? '';

        this.provider = user.provider ?? '';
        this.providerId = user.providerId ?? '';

        // Can delete, I think
        // this.accountId = user.accountId ?? '';

        this.createdAt = user.createdAt || undefined
        this.updatedAt = user.updatedAt || undefined;
    }

    /**
     * Return public profile object of the user info.
     */
    public getPublicProfile() {
        return {
            email: this.email,
            account: {
                name: 'my-name'
            }
        };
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
}