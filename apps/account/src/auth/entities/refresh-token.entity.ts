import { createHmac } from 'crypto'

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

export class RefreshTokenEntity implements RefreshToken {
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

    public setToken(token: string, secret: string) {
        this.hashedToken = this.createHmacSha256(token, secret);
        return this;
    }

    /**
     * Generate hmac sha256 hash
     */
    private createHmacSha256(message: string, secret: string): string {
        return createHmac('sha256', secret)
            .update(message)
            .digest('hex');
    }
}
