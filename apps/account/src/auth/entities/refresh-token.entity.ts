import { compare, genSalt, hash } from "bcryptjs";

export interface RefreshToken {
    id: string;
    userId: string;
    hashedToken: string;
    device: string;
    ip: string;
    userAgent: string;
    expiresAt: Date;
    createdAt: Date;
}

export class RefreshTokenEntity implements RefreshToken{
    id: string;
    userId: string;
    hashedToken: string;
    device: string;
    ip: string;
    userAgent: string;
    expiresAt: Date;
    createdAt: Date;

    constructor(partial: Partial<RefreshTokenEntity>) {
        Object.assign(this, partial);
    }

    public async setToken(token: string) {
        const salt = await genSalt(10);
        this.hashedToken = await hash(token, salt);
        return this;
    }

    public async validateToken(token: string): Promise<boolean> {
        // TODO: fix comparison
        return (
            await compare(token, this.hashedToken)
            // &&
            // new Date(this.expiresAt) < new Date()
        );
    }
}
