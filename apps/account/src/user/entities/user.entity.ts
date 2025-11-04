import { AccountEntity } from "@account/user/entities/account.entity";
import { FullUserProfile, PublicUser, User } from '@app/interfaces'
import { Role } from "@app/interfaces/role.interface";
import { compare, genSalt, hash } from 'bcryptjs';

export class UserEntity implements User {
    id: string;
    email: string;

    provider: string;
    providerId: string;
    tokenVersion: number;

    accountId?: string;
    account: AccountEntity;

    roles: Role[];

    originGuestId: string;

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

        this.accountId = user.accountId ?? undefined;
        this.account = new AccountEntity(user.account ?? {});

        this.roles = user.roles ?? [];

        this.originGuestId = user.originGuestId ?? '';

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
     * Lazy calculated list of permissions.
     * Return unique list of permissions from all user roles.
     */
    public getPermissions(): string[] {
        if (!this._permissions) {
            this._permissions = [
                ...new Set(
                    this.roles.flatMap((role) =>
                        role.permissions.map((perm) => perm.name),
                    ),
                ),
            ];
        }
        return this._permissions;
    }
    private _permissions?: string[];

    /**
     * Return full profile data of auth user.
     * Include roles and permission.
     */
    public getFullProfile(): FullUserProfile {
        return {
            ...this.getPublicProfile(),
            email: this.email,
            permissions: this.getPermissions(),
        };
    }

    /**
     * Return public profile object of the user info.
     * Only public info.
     */
    public getPublicProfile(): PublicUser {
        return {
            id: this.id,

            roles  : this.roles.map(role => role.name),
            account: this.account,

            emailConfirmedAt: this.emailConfirmedAt,
            createdAt       : this.createdAt,
            updatedAt       : this.updatedAt,
        };
    }
}