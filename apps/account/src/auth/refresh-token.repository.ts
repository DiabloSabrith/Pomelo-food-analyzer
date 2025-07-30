import { RefreshToken, RefreshTokenEntity } from "@account/auth/entities/refresh-token.entity";
import { PrismaService } from "@account/database/prisma.service";
import { Injectable } from '@nestjs/common';

@Injectable()
export class RefreshTokenRepository {
    constructor(private readonly prisma: PrismaService) {

    }

    async saveToken(data: RefreshTokenEntity): Promise<RefreshToken> {
        return this.prisma.refreshToken.create({
            data
        }) as Promise<RefreshToken>;
    }

    async findTokenByHashedToken(hashedToken: string): Promise<RefreshToken> {
        return this.prisma.refreshToken.findUnique({
            where: { hashedToken }
        }) as Promise<RefreshToken>;
    }

    async findTokensByUserId(userId: string): Promise<RefreshToken[]> {
        return this.prisma.refreshToken.findMany({
            where: { userId }
        }) as Promise<RefreshToken[]>;
    }

    async revokeTokenById(id: string) {
        await this.prisma.refreshToken.deleteMany({
            where: { id }
        });
    }

    async revokeToken(token: string) {
        await this.prisma.refreshToken.deleteMany({
            where: { hashedToken: token }
        });
    }

    async revokeAllForUser(userId: string) {
        await this.prisma.refreshToken.deleteMany({
            where: { userId }
        });
    }

    async revokeExpiredTokens() {
        return (await this.prisma.refreshToken.deleteMany({
            where: {
                expiresAt: { lt: new Date() },
            },
        })).count;
    }
}
